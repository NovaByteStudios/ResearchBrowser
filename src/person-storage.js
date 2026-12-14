const fs = require("fs");
const path = require("path");
const { normalizeTags } = require("./tag-utils");

let storageFilePath = null;

function createEmptyStorage() {
  return {
    version: 1,
    workspaces: {}
  };
}

function initializePersonStorage(userDataPath) {
  storageFilePath = path.join(
    userDataPath,
    "person-data.json"
  );

  ensureStorageFile();

  console.log(
    "Personenspeicher:",
    storageFilePath
  );
}

function ensureStorageFile() {
  if (
    !storageFilePath ||
    fs.existsSync(storageFilePath)
  ) {
    return;
  }

  writeStorage(createEmptyStorage());
}

function readStorage() {
  if (!storageFilePath) {
    return createEmptyStorage();
  }

  ensureStorageFile();

  try {
    const fileContent = fs.readFileSync(
      storageFilePath,
      "utf8"
    );

    const parsedData = JSON.parse(fileContent);

    if (
      !parsedData ||
      typeof parsedData !== "object" ||
      !parsedData.workspaces ||
      typeof parsedData.workspaces !== "object"
    ) {
      return createEmptyStorage();
    }

    return parsedData;
  } catch (error) {
    console.error(
      "Personen konnten nicht gelesen werden:",
      error
    );

    return createEmptyStorage();
  }
}

function writeStorage(data) {
  if (!storageFilePath) {
    return;
  }

  const temporaryFilePath =
    storageFilePath + ".temporary";

  try {
    fs.writeFileSync(
      temporaryFilePath,
      JSON.stringify(data, null, 2),
      "utf8"
    );

    fs.renameSync(
      temporaryFilePath,
      storageFilePath
    );
  } catch (error) {
    console.error(
      "Personen konnten nicht gespeichert werden:",
      error
    );

    if (fs.existsSync(temporaryFilePath)) {
      fs.unlinkSync(temporaryFilePath);
    }

    throw error;
  }
}

function normalizePersonUrl(url) {
  const cleanedUrl = String(url || "").trim();

  if (cleanedUrl === "") {
    return "";
  }

  if (
    cleanedUrl.startsWith("http://") ||
    cleanedUrl.startsWith("https://")
  ) {
    return cleanedUrl;
  }

  if (
    cleanedUrl.includes(".") &&
    !cleanedUrl.includes(" ")
  ) {
    return "https://" + cleanedUrl;
  }

  return cleanedUrl;
}

function normalizePersonData(personData) {
  return {
    name: String(personData?.name || "").trim(),
    role: String(personData?.role || "").trim(),
    description: String(
      personData?.description || ""
    ).trim(),
    url: normalizePersonUrl(personData?.url),
    tags: normalizeTags(personData?.tags)
  };
}

function loadPersons(workspaceId) {
  if (!workspaceId) {
    return [];
  }

  const storage = readStorage();
  const workspacePersons =
    storage.workspaces[String(workspaceId)];

  if (!Array.isArray(workspacePersons)) {
    return [];
  }

  return workspacePersons.map((person) => {
    return {
      ...person,
      role: String(person.role || ""),
      description: String(person.description || ""),
      url: normalizePersonUrl(person.url),
      tags: normalizeTags(person.tags)
    };
  });
}

function createPerson(
  workspaceId,
  personData
) {
  if (!workspaceId) {
    return {
      success: false,
      error: "Es ist kein Workspace geöffnet."
    };
  }

  const person =
    normalizePersonData(personData);

  if (person.name === "") {
    return {
      success: false,
      error: "Die Person benötigt einen Namen."
    };
  }

  const storage = readStorage();
  const normalizedWorkspaceId =
    String(workspaceId);

  if (
    !Array.isArray(
      storage.workspaces[
        normalizedWorkspaceId
      ]
    )
  ) {
    storage.workspaces[
      normalizedWorkspaceId
    ] = [];
  }

  const timestamp = new Date().toISOString();

  const newPerson = {
    id:
      "person-" +
      Date.now() +
      "-" +
      Math.random()
        .toString(36)
        .slice(2, 8),

    ...person,
    createdAt: timestamp,
    updatedAt: timestamp
  };

  storage.workspaces[
    normalizedWorkspaceId
  ].unshift(newPerson);

  writeStorage(storage);

  return {
    success: true,
    person: newPerson
  };
}

function updatePerson(
  workspaceId,
  personId,
  personData
) {
  if (!workspaceId || !personId) {
    return {
      success: false,
      error:
        "Workspace oder Person wurde nicht gefunden."
    };
  }

  const person =
    normalizePersonData(personData);

  if (person.name === "") {
    return {
      success: false,
      error: "Die Person benötigt einen Namen."
    };
  }

  const storage = readStorage();
  const normalizedWorkspaceId =
    String(workspaceId);

  const workspacePersons =
    storage.workspaces[
      normalizedWorkspaceId
    ];

  if (!Array.isArray(workspacePersons)) {
    return {
      success: false,
      error: "Die Person wurde nicht gefunden."
    };
  }

  const savedPerson = workspacePersons.find(
    (entry) =>
      entry.id === String(personId)
  );

  if (!savedPerson) {
    return {
      success: false,
      error: "Die Person wurde nicht gefunden."
    };
  }

  Object.assign(savedPerson, person);
  savedPerson.updatedAt =
    new Date().toISOString();

  writeStorage(storage);

  return {
    success: true,
    person: savedPerson
  };
}

function deletePerson(
  workspaceId,
  personId
) {
  if (!workspaceId || !personId) {
    return {
      success: false,
      error:
        "Workspace oder Person wurde nicht gefunden."
    };
  }

  const storage = readStorage();
  const normalizedWorkspaceId =
    String(workspaceId);

  const workspacePersons =
    storage.workspaces[
      normalizedWorkspaceId
    ];

  if (!Array.isArray(workspacePersons)) {
    return {
      success: false,
      error: "Die Person wurde nicht gefunden."
    };
  }

  const remainingPersons =
    workspacePersons.filter(
      (person) =>
        person.id !== String(personId)
    );

  if (
    remainingPersons.length ===
    workspacePersons.length
  ) {
    return {
      success: false,
      error: "Die Person wurde nicht gefunden."
    };
  }

  storage.workspaces[
    normalizedWorkspaceId
  ] = remainingPersons;

  writeStorage(storage);

  return {
    success: true
  };
}

function deleteWorkspacePersons(workspaceId) {
  if (!workspaceId) {
    return false;
  }

  const storage = readStorage();

  delete storage.workspaces[
    String(workspaceId)
  ];

  writeStorage(storage);

  return true;
}

module.exports = {
  initializePersonStorage,
  loadPersons,
  createPerson,
  updatePerson,
  deletePerson,
  deleteWorkspacePersons
};
