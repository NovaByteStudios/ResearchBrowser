const fs = require("fs");
const path = require("path");

const MAX_HISTORY_ENTRIES = 1000;

let storageFilePath = null;

function createEmptyStorage() {
  return {
    version: 1,
    workspaces: {}
  };
}

function initializeHistoryStorage(userDataPath) {
  storageFilePath = path.join(
    userDataPath,
    "history-data.json"
  );

  ensureStorageFile();

  console.log(
    "Verlaufsspeicher:",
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
      "Verlauf konnte nicht gelesen werden:",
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
      "Verlauf konnte nicht gespeichert werden:",
      error
    );

    if (fs.existsSync(temporaryFilePath)) {
      fs.unlinkSync(temporaryFilePath);
    }

    throw error;
  }
}

function normalizeHistoryEntry(entry) {
  return {
    id: String(entry?.id || ""),
    url: String(entry?.url || ""),
    title: String(entry?.title || ""),
    domain: String(entry?.domain || ""),
    visitedAt: String(entry?.visitedAt || "")
  };
}

function getWorkspaceHistory(storage, workspaceId) {
  const workspaceHistory =
    storage.workspaces[String(workspaceId)];

  if (!Array.isArray(workspaceHistory)) {
    return [];
  }

  return workspaceHistory
    .map(normalizeHistoryEntry)
    .filter((entry) => entry.id !== "" && entry.url !== "");
}

function loadHistory(workspaceId) {
  if (!workspaceId) {
    return [];
  }

  return getWorkspaceHistory(
    readStorage(),
    workspaceId
  );
}

function addHistoryEntry(workspaceId, entryData) {
  if (!workspaceId || !entryData?.url) {
    return null;
  }

  const url = String(entryData.url).trim();

  if (
    !url.startsWith("http://") &&
    !url.startsWith("https://")
  ) {
    return null;
  }

  let domain = "";

  try {
    domain = new URL(url).hostname;
  } catch (error) {
    return null;
  }

  const storage = readStorage();
  const normalizedWorkspaceId =
    String(workspaceId);
  const workspaceHistory =
    getWorkspaceHistory(
      storage,
      normalizedWorkspaceId
    );

  const title = String(
    entryData.title || ""
  ).trim();
  const visitedAt =
    new Date().toISOString();

  const newestEntry = workspaceHistory[0];

  if (newestEntry && newestEntry.url === url) {
    newestEntry.title = title || newestEntry.title;
    newestEntry.visitedAt = visitedAt;
    storage.workspaces[
      normalizedWorkspaceId
    ] = workspaceHistory;
    writeStorage(storage);
    return newestEntry;
  }

  const newEntry = {
    id:
      "history-" +
      Date.now() +
      "-" +
      Math.random()
        .toString(36)
        .slice(2, 8),
    url,
    title,
    domain,
    visitedAt
  };

  workspaceHistory.unshift(newEntry);

  storage.workspaces[
    normalizedWorkspaceId
  ] = workspaceHistory.slice(
    0,
    MAX_HISTORY_ENTRIES
  );

  writeStorage(storage);

  return newEntry;
}

function updateHistoryTitle(
  workspaceId,
  url,
  title
) {
  if (!workspaceId || !url || !title) {
    return false;
  }

  const storage = readStorage();
  const normalizedWorkspaceId =
    String(workspaceId);
  const workspaceHistory =
    getWorkspaceHistory(
      storage,
      normalizedWorkspaceId
    );

  const entry = workspaceHistory.find(
    (item) => item.url === url
  );

  if (!entry || entry.title === title) {
    return false;
  }

  entry.title = String(title);

  storage.workspaces[
    normalizedWorkspaceId
  ] = workspaceHistory;

  writeStorage(storage);

  return true;
}

function deleteHistoryEntry(
  workspaceId,
  entryId
) {
  if (!workspaceId || !entryId) {
    return false;
  }

  const storage = readStorage();
  const normalizedWorkspaceId =
    String(workspaceId);

  storage.workspaces[
    normalizedWorkspaceId
  ] = getWorkspaceHistory(
    storage,
    normalizedWorkspaceId
  ).filter(
    (entry) =>
      entry.id !== String(entryId)
  );

  writeStorage(storage);

  return true;
}

function clearHistory(workspaceId) {
  if (!workspaceId) {
    return false;
  }

  const storage = readStorage();

  storage.workspaces[
    String(workspaceId)
  ] = [];

  writeStorage(storage);

  return true;
}

function deleteWorkspaceHistory(workspaceId) {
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
  initializeHistoryStorage,
  loadHistory,
  addHistoryEntry,
  updateHistoryTitle,
  deleteHistoryEntry,
  clearHistory,
  deleteWorkspaceHistory
};
