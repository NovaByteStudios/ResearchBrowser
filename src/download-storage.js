const fs = require("fs");
const path = require("path");

let storageFilePath = null;

function createEmptyStorage() {
  return {
    version: 1,
    workspaces: {}
  };
}

function initializeDownloadStorage(userDataPath) {
  storageFilePath = path.join(
    userDataPath,
    "download-data.json"
  );

  ensureStorageFile();

  console.log(
    "Download-Speicher:",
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
      "Downloads konnten nicht gelesen werden:",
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
      "Downloads konnten nicht gespeichert werden:",
      error
    );

    if (fs.existsSync(temporaryFilePath)) {
      fs.unlinkSync(temporaryFilePath);
    }

    throw error;
  }
}

function normalizeDownload(download) {
  return {
    id: String(download?.id || ""),
    filename: String(download?.filename || "Unbenannte Datei"),
    url: String(download?.url || ""),
    domain: String(download?.domain || ""),
    savePath: String(download?.savePath || ""),
    totalBytes: Number(download?.totalBytes) || 0,
    receivedBytes: Number(download?.receivedBytes) || 0,
    state: String(download?.state || "progress"),
    isPaused: Boolean(download?.isPaused),
    startedAt: String(download?.startedAt || ""),
    endedAt: String(download?.endedAt || "")
  };
}

function loadDownloads(workspaceId) {
  if (!workspaceId) {
    return [];
  }

  const storage = readStorage();
  const workspaceDownloads =
    storage.workspaces[String(workspaceId)];

  if (!Array.isArray(workspaceDownloads)) {
    return [];
  }

  return workspaceDownloads
    .map(normalizeDownload)
    .filter((download) => download.id !== "");
}

function upsertDownload(workspaceId, download) {
  if (!workspaceId || !download?.id) {
    return false;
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

  const normalizedDownload =
    normalizeDownload(download);

  const existingIndex =
    storage.workspaces[
      normalizedWorkspaceId
    ].findIndex(
      (entry) =>
        entry.id === normalizedDownload.id
    );

  if (existingIndex >= 0) {
    storage.workspaces[
      normalizedWorkspaceId
    ][existingIndex] = normalizedDownload;
  } else {
    storage.workspaces[
      normalizedWorkspaceId
    ].unshift(normalizedDownload);
  }

  writeStorage(storage);

  return true;
}

function deleteDownload(workspaceId, downloadId) {
  if (!workspaceId || !downloadId) {
    return false;
  }

  const storage = readStorage();
  const normalizedWorkspaceId =
    String(workspaceId);

  const workspaceDownloads =
    storage.workspaces[
      normalizedWorkspaceId
    ];

  if (!Array.isArray(workspaceDownloads)) {
    return true;
  }

  storage.workspaces[
    normalizedWorkspaceId
  ] = workspaceDownloads.filter(
    (download) =>
      download.id !== String(downloadId)
  );

  writeStorage(storage);

  return true;
}

function deleteWorkspaceDownloads(workspaceId) {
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
  initializeDownloadStorage,
  loadDownloads,
  upsertDownload,
  deleteDownload,
  deleteWorkspaceDownloads
};
