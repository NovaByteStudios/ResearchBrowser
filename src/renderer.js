const addressBar =
  document.querySelector(".address-bar");

const startSearchInput =
  document.querySelector(".search-box input");

const homeButton =
  document.querySelector('[data-action="home"]');

const backButton =
  document.querySelector('[data-action="back"]');

const forwardButton =
  document.querySelector('[data-action="forward"]');

const reloadButton =
  document.querySelector('[data-action="reload"]');

const loadingBar =
  document.querySelector(".loading-bar");

const tabsContainer =
  document.querySelector("#tabs-container");

const newTabButton =
  document.querySelector("#new-tab-button");
const saveSourceButton =
  document.querySelector(
    ".save-source-button"
  );
const showWorkspacesButton =
  document.querySelector("#show-workspaces-button");
const showSourcesButton =
  document.querySelector(
    "#show-sources-button"
  );

const returnToBrowserButton =
  document.querySelector(
    "#return-to-browser-button"
  );

const browserSidebarButton =
  document.querySelector(
    "#show-browser-button"
  );

const startPage =
  document.querySelector(".start-page");

const sourcesPage =
  document.querySelector("#sources-page");

const sourcesEmptyState =
  document.querySelector(
    "#sources-empty-state"
  );

const sourcesList =
  document.querySelector(
    "#sources-list"
  );

const sourceTagEditor =
  document.querySelector(
    "#source-tag-editor"
  );

const sourceTagForm =
  document.querySelector(
    "#source-tag-form"
  );

const sourceTagSourceId =
  document.querySelector(
    "#source-tag-source-id"
  );

const sourceTagSourceTitle =
  document.querySelector(
    "#source-tag-source-title"
  );

const sourceTagsInput =
  document.querySelector(
    "#source-tags-input"
  );

const sourceTagFormError =
  document.querySelector(
    "#source-tag-form-error"
  );

const closeSourceTagEditorButton =
  document.querySelector(
    "#close-source-tag-editor-button"
  );

const cancelSourceTagsButton =
  document.querySelector(
    "#cancel-source-tags-button"
  );

const saveSourceTagsButton =
  document.querySelector(
    "#save-source-tags-button"
  );

const showNotesButton = document.querySelector("#show-notes-button");
const notesPage = document.querySelector("#notes-page");
const notesEmptyState = document.querySelector("#notes-empty-state");
const notesList = document.querySelector("#notes-list");
const noteEditor = document.querySelector("#note-editor");
const noteEditorHeading = document.querySelector("#note-editor-heading");
const noteForm = document.querySelector("#note-form");
const noteIdInput = document.querySelector("#note-id");
const noteTitleInput = document.querySelector("#note-title");
const noteSourceSelect = document.querySelector("#note-source");
const noteTagsInput = document.querySelector("#note-tags");
const noteContentInput = document.querySelector("#note-content");
const noteFormError = document.querySelector("#note-form-error");
const newNoteButton = document.querySelector("#new-note-button");
const createFirstNoteButton = document.querySelector("#create-first-note-button");
const closeNoteEditorButton = document.querySelector("#close-note-editor-button");
const cancelNoteButton = document.querySelector("#cancel-note-button");
const returnToBrowserFromNotesButton = document.querySelector("#return-to-browser-from-notes-button");
const showPersonsButton = document.querySelector("#show-persons-button");
const personsPage = document.querySelector("#persons-page");
const personsEmptyState = document.querySelector("#persons-empty-state");
const personsList = document.querySelector("#persons-list");
const personEditor = document.querySelector("#person-editor");
const personEditorHeading = document.querySelector("#person-editor-heading");
const personForm = document.querySelector("#person-form");
const personIdInput = document.querySelector("#person-id");
const personNameInput = document.querySelector("#person-name");
const personRoleInput = document.querySelector("#person-role");
const personUrlInput = document.querySelector("#person-url");
const personTagsInput = document.querySelector("#person-tags");
const personDescriptionInput = document.querySelector("#person-description");
const personFormError = document.querySelector("#person-form-error");
const newPersonButton = document.querySelector("#new-person-button");
const createFirstPersonButton = document.querySelector("#create-first-person-button");
const closePersonEditorButton = document.querySelector("#close-person-editor-button");
const cancelPersonButton = document.querySelector("#cancel-person-button");
const returnToBrowserFromPersonsButton = document.querySelector("#return-to-browser-from-persons-button");
const showDashboardButton = document.querySelector("#show-dashboard-button");
const dashboardPage = document.querySelector("#dashboard-page");
const dashboardSummary = document.querySelector("#dashboard-summary");
const dashboardTabsCount = document.querySelector("#dashboard-tabs-count");
const dashboardSourcesCount = document.querySelector("#dashboard-sources-count");
const dashboardNotesCount = document.querySelector("#dashboard-notes-count");
const dashboardPersonsCount = document.querySelector("#dashboard-persons-count");
const dashboardTagsCount = document.querySelector("#dashboard-tags-count");
const dashboardRecentSources = document.querySelector("#dashboard-recent-sources");
const dashboardRecentNotes = document.querySelector("#dashboard-recent-notes");
const dashboardRecentPersons = document.querySelector("#dashboard-recent-persons");
const dashboardTopTags = document.querySelector("#dashboard-top-tags");
const returnToBrowserFromDashboardButton = document.querySelector("#return-to-browser-from-dashboard-button");
const dashboardNewNoteButton = document.querySelector("#dashboard-new-note-button");
const dashboardNewPersonButton = document.querySelector("#dashboard-new-person-button");
const dashboardSaveSourceButton = document.querySelector("#dashboard-save-source-button");
const dashboardStatCards = document.querySelectorAll(".dashboard-stat-card");
const showDownloadsButton = document.querySelector("#show-downloads-button");
const downloadsButton = document.querySelector("#downloads-button");
const downloadsBadge = document.querySelector("#downloads-badge");
const downloadsPage = document.querySelector("#downloads-page");
const downloadsEmptyState = document.querySelector("#downloads-empty-state");
const downloadsList = document.querySelector("#downloads-list");
const clearFinishedDownloadsButton = document.querySelector("#clear-finished-downloads-button");
const returnToBrowserFromDownloadsButton = document.querySelector("#return-to-browser-from-downloads-button");
let currentDownloads = [];
const pageInfoButton = document.querySelector("#page-info-button");
const pageInfoPage = document.querySelector("#page-info-page");
const pageInfoEmptyState = document.querySelector("#page-info-empty-state");
const pageInfoContent = document.querySelector("#page-info-content");
const pageInfoTitle = document.querySelector("#page-info-title");
const pageInfoDomain = document.querySelector("#page-info-domain");
const pageInfoSecurity = document.querySelector("#page-info-security");
const pageInfoUrl = document.querySelector("#page-info-url");
const pageInfoOrigin = document.querySelector("#page-info-origin");
const pageInfoProtocol = document.querySelector("#page-info-protocol");
const pageInfoStatus = document.querySelector("#page-info-status");
const pageInfoFavicon = document.querySelector("#page-info-favicon");
const pageInfoFaviconPlaceholder = document.querySelector("#page-info-favicon-placeholder");
const pageInfoZoom = document.querySelector("#page-info-zoom");
const returnToBrowserFromPageInfoButton = document.querySelector("#return-to-browser-from-page-info-button");
const zoomOutButton = document.querySelector("#zoom-out-button");
const zoomInButton = document.querySelector("#zoom-in-button");
const zoomResetButton = document.querySelector("#zoom-reset-button");
const copyPageUrlButton = document.querySelector("#copy-page-url-button");
const saveSourceFromInfoButton = document.querySelector("#save-source-from-info-button");
const openPageInNewTabButton = document.querySelector("#open-page-in-new-tab-button");
const reloadFromInfoButton = document.querySelector("#reload-from-info-button");
const showHistoryButton = document.querySelector("#show-history-button");
const historyButton = document.querySelector("#history-button");
const historyPage = document.querySelector("#history-page");
const historyList = document.querySelector("#history-list");
const historyEmptyState = document.querySelector("#history-empty-state");
const historyEmptyText = document.querySelector("#history-empty-text");
const historySearchInput = document.querySelector("#history-search-input");
const clearHistoryButton = document.querySelector("#clear-history-button");
const returnToBrowserFromHistoryButton = document.querySelector("#return-to-browser-from-history-button");
let currentHistory = [];
const navigationBar = document.querySelector(".navigation-bar");
const findButton = document.querySelector("#find-button");
const findBar = document.querySelector("#find-bar");
const findInput = document.querySelector("#find-input");
const findResults = document.querySelector("#find-results");
const findPrevButton = document.querySelector("#find-prev-button");
const findNextButton = document.querySelector("#find-next-button");
const findCloseButton = document.querySelector("#find-close-button");
let findBarOpen = false;
let currentPageInfo = null;
let currentZoomFactor = 1;

let activeTabId = null;
let currentTabs = [];
let editingSourceForTags = null;
let availableNoteSources = [];
const activeWorkspaceName =
  document.querySelector(".workspace-name strong");
const savedActiveWorkspace =
  localStorage.getItem(
    "research-browser-active-workspace"
  );

if (savedActiveWorkspace) {
  try {
    const activeWorkspace =
      JSON.parse(savedActiveWorkspace);

    if (
      activeWorkspace &&
      activeWorkspace.name &&
      activeWorkspaceName
    ) {
      activeWorkspaceName.textContent =
        activeWorkspace.name;
    }
  } catch (error) {
    console.error(
      "Aktiver Workspace konnte nicht gelesen werden:",
      error
    );
  }
}
function formatSourceDate(savedAt) {
  if (!savedAt) {
    return "Unbekanntes Datum";
  }

  const savedDate = new Date(savedAt);

  if (Number.isNaN(savedDate.getTime())) {
    return "Unbekanntes Datum";
  }

  return new Intl.DateTimeFormat(
    "de-DE",
    {
      dateStyle: "medium",
      timeStyle: "short"
    }
  ).format(savedDate);
}
async function openSavedSource(source) {
  try {
    const result =
      await window.browserAPI.openSource(
        source.url
      );

    if (!result || !result.success) {
      const errorMessage =
        result && result.error
          ? result.error
          : "Die Quelle konnte nicht geöffnet werden.";

      window.alert(errorMessage);
      return;
    }

    showBrowserPage();
  } catch (error) {
    console.error(
      "Quelle konnte nicht geöffnet werden:",
      error
    );

    window.alert(
      "Beim Öffnen der Quelle ist ein Fehler aufgetreten."
    );
  }
}
async function removeSavedSource(source) {
  const shouldDelete = window.confirm(
    `Quelle „${source.title}“ wirklich löschen?`
  );

  if (!shouldDelete) {
    return;
  }

  try {
    const result =
      await window.browserAPI.deleteSource(
        source.id
      );

    if (!result || !result.success) {
      const errorMessage =
        result && result.error
          ? result.error
          : "Die Quelle konnte nicht gelöscht werden.";

      window.alert(errorMessage);
      return;
    }

    await renderSources();
  } catch (error) {
    console.error(
      "Quelle konnte nicht gelöscht werden:",
      error
    );

    window.alert(
      "Beim Löschen der Quelle ist ein Fehler aufgetreten."
    );
  }
}

function closeSourceTagEditor() {
  sourceTagEditor.classList.add("hidden");

  sourceTagForm.reset();
  sourceTagSourceId.value = "";
  sourceTagSourceTitle.textContent = "";
  sourceTagFormError.textContent = "";
  sourceTagFormError.classList.add("hidden");

  editingSourceForTags = null;
  saveSourceTagsButton.disabled = false;
  saveSourceTagsButton.textContent =
    "Tags speichern";
}

function editSourceTags(source) {
  editingSourceForTags = source;

  const currentTags =
    Array.isArray(source.tags)
      ? source.tags
      : [];

  sourceTagSourceId.value =
    source.id || "";

  sourceTagSourceTitle.textContent =
    source.title || "Unbenannte Quelle";

  sourceTagsInput.value =
    currentTags.join(", ");

  sourceTagFormError.textContent = "";
  sourceTagFormError.classList.add("hidden");

  sourceTagEditor.classList.remove("hidden");

  sourceTagsInput.focus();
  sourceTagsInput.select();
}

async function saveSourceTags(event) {
  event.preventDefault();

  if (!editingSourceForTags) {
    sourceTagFormError.textContent =
      "Es wurde keine Quelle ausgewählt.";

    sourceTagFormError.classList.remove(
      "hidden"
    );

    return;
  }

  const tags = sourceTagsInput.value
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag !== "");

  saveSourceTagsButton.disabled = true;
  saveSourceTagsButton.textContent =
    "Wird gespeichert...";

  sourceTagFormError.textContent = "";
  sourceTagFormError.classList.add("hidden");

  try {
    const result =
      await window.browserAPI.updateSourceTags(
        editingSourceForTags.id,
        tags
      );

    if (!result || result.success === false) {
      throw new Error(
        result?.error ||
          "Die Tags konnten nicht gespeichert werden."
      );
    }

    closeSourceTagEditor();
    await renderSources();
  } catch (error) {
    console.error(
      "Quellen-Tags konnten nicht gespeichert werden:",
      error
    );

    sourceTagFormError.textContent =
      error?.message ||
      "Die Tags konnten nicht gespeichert werden.";

    sourceTagFormError.classList.remove(
      "hidden"
    );

    saveSourceTagsButton.disabled = false;
    saveSourceTagsButton.textContent =
      "Tags speichern";
  }
}
function createSourceCard(source) {
  const sourceCard =
    document.createElement("article");

  sourceCard.className = "source-card";

  const information =
    document.createElement("div");

  information.className =
    "source-card-information";

  const domain =
    document.createElement("span");

  domain.className = "source-domain";
  domain.textContent =
    source.domain || "Unbekannte Website";

  const title =
    document.createElement("h2");

  title.className = "source-title";
  title.textContent =
    source.title || "Unbenannte Quelle";

  const url =
    document.createElement("p");

  url.className = "source-url";
  url.textContent = source.url || "";
  url.title = source.url || "";

  const tagsContainer =
  document.createElement("div");

tagsContainer.className = "source-tags";

const sourceTags = Array.isArray(source.tags)
  ? source.tags
  : [];

for (const tag of sourceTags) {
  const tagElement =
    document.createElement("span");

  tagElement.className = "source-tag";
  tagElement.textContent = tag;

  tagsContainer.appendChild(tagElement);
}

tagsContainer.classList.toggle(
  "hidden",
  sourceTags.length === 0
);

  const savedDate =
    document.createElement("span");

  savedDate.className = "source-saved-date";
  savedDate.textContent =
    "Gespeichert am " +
    formatSourceDate(source.savedAt);

  information.append(
    domain,
    title,
    url,
    tagsContainer,
    savedDate
  );

  const actions =
    document.createElement("div");

  actions.className = "source-card-actions";

  const openButton =
    document.createElement("button");

  openButton.className =
    "source-action-button source-open-button";

  openButton.type = "button";
  openButton.textContent = "Öffnen";

  openButton.addEventListener(
    "click",
    () => {
      openSavedSource(source);
    }
  );

  const createNoteButton =
    document.createElement("button");

  createNoteButton.className =
    "source-action-button source-note-button";

  createNoteButton.type = "button";
  createNoteButton.textContent = "Notiz erstellen";

  createNoteButton.addEventListener(
    "click",
    async () => {
      showNotesPage();
      await openNoteEditor(null, source.id);
    }
  );

  const editTagsButton =
  document.createElement("button");

editTagsButton.className =
  "source-action-button source-tags-button";

editTagsButton.type = "button";
editTagsButton.textContent =
  "Tags bearbeiten";

editTagsButton.addEventListener(
  "click",
  () => {
    editSourceTags(source);
  }
);

  const deleteButton =
    document.createElement("button");

  deleteButton.className =
    "source-action-button source-delete-button";

  deleteButton.type = "button";
  deleteButton.textContent = "Löschen";

  deleteButton.addEventListener(
    "click",
    () => {
      removeSavedSource(source);
    }
  );

  actions.append(
    openButton,
    createNoteButton,
    editTagsButton,
    deleteButton
  );

  sourceCard.append(
    information,
    actions
  );

  return sourceCard;
}
async function renderSources() {
  sourcesList.replaceChildren();

  try {
    const sources =
      await window.browserAPI.loadSources();

    if (
      !Array.isArray(sources) ||
      sources.length === 0
    ) {
      sourcesEmptyState.classList.remove(
        "hidden"
      );

      return;
    }

    sourcesEmptyState.classList.add(
      "hidden"
    );

    for (const source of sources) {
      const sourceCard =
        createSourceCard(source);

      sourcesList.appendChild(
        sourceCard
      );
    }
  } catch (error) {
    console.error(
      "Quellen konnten nicht geladen werden:",
      error
    );

    sourcesEmptyState.classList.remove(
      "hidden"
    );

    window.alert(
      "Die gespeicherten Quellen konnten nicht geladen werden."
    );
  }
}
function updateSidebarSelection(
  activeButton
) {
  const sidebarButtons =
    document.querySelectorAll(
      ".sidebar-navigation .sidebar-button"
    );

  for (const button of sidebarButtons) {
    button.classList.toggle(
      "active",
      button === activeButton
    );
  }
}

function showSourcesPage() {
  startPage.classList.add("hidden");
  notesPage.classList.add("hidden");
  personsPage.classList.add("hidden");
  dashboardPage.classList.add("hidden");
  downloadsPage.classList.add("hidden");
  pageInfoPage.classList.add("hidden");
  historyPage.classList.add("hidden");
  closeNoteEditor();
  closePersonEditor();
  sourcesPage.classList.remove("hidden");

  updateSidebarSelection(
    showSourcesButton
  );

  window.browserAPI.showInternalPage(
    "sources"
  );
  renderSources();
}

function showBrowserPage() {
  sourcesPage.classList.add("hidden");
  notesPage.classList.add("hidden");
  personsPage.classList.add("hidden");
  dashboardPage.classList.add("hidden");
  downloadsPage.classList.add("hidden");
  pageInfoPage.classList.add("hidden");
  historyPage.classList.add("hidden");
  closeNoteEditor();
  closePersonEditor();

  updateSidebarSelection(
    browserSidebarButton
  );

  window.browserAPI.showInternalPage(
    "browser"
  );

  const activeTabHasPage =
    addressBar.value.trim() !== "";

  startPage.classList.toggle(
    "hidden",
    activeTabHasPage
  );
}

function getNotesStorageKey() {
  const name = activeWorkspaceName ? activeWorkspaceName.textContent.trim() : "default";
  return "research-browser-notes:" + name;
}

async function loadNotes() {
  if (window.browserAPI && typeof window.browserAPI.loadNotes === "function") {
    const result = await window.browserAPI.loadNotes();
    return Array.isArray(result) ? result : [];
  }
  try {
    const value = localStorage.getItem(getNotesStorageKey());
    const notes = value ? JSON.parse(value) : [];
    return Array.isArray(notes) ? notes : [];
  } catch (error) {
    console.error("Notizen konnten nicht gelesen werden:", error);
    return [];
  }
}

function persistNotes(notes) {
  localStorage.setItem(getNotesStorageKey(), JSON.stringify(notes));
}

function closeNoteEditor() {
  if (!noteEditor) return;
  noteEditor.classList.add("hidden");
  noteForm.reset();
  noteIdInput.value = "";
  noteFormError.textContent = "";
  noteFormError.classList.add("hidden");
}

async function loadNoteSourceOptions(selectedSourceId = "") {
  noteSourceSelect.replaceChildren();

  const emptyOption = document.createElement("option");
  emptyOption.value = "";
  emptyOption.textContent = "Keine Quelle verknüpfen";
  noteSourceSelect.appendChild(emptyOption);

  try {
    availableNoteSources = await window.browserAPI.loadSources();
    if (!Array.isArray(availableNoteSources)) {
      availableNoteSources = [];
    }
  } catch (error) {
    console.error("Quellen für Notizen konnten nicht geladen werden:", error);
    availableNoteSources = [];
  }

  availableNoteSources.forEach((source) => {
    const option = document.createElement("option");
    option.value = String(source.id);
    option.textContent = source.title || source.domain || source.url || "Unbenannte Quelle";
    noteSourceSelect.appendChild(option);
  });

  noteSourceSelect.value = selectedSourceId ? String(selectedSourceId) : "";
}

async function openNoteEditor(note = null, preferredSourceId = "") {
  noteForm.reset();
  noteFormError.classList.add("hidden");
  noteFormError.textContent = "";

  const selectedSourceId = note && note.sourceId
    ? note.sourceId
    : preferredSourceId;
  await loadNoteSourceOptions(selectedSourceId);

  if (note) {
    noteEditorHeading.textContent = "Notiz bearbeiten";
    noteIdInput.value = note.id;
    noteTitleInput.value = note.title || "";
    noteTagsInput.value = Array.isArray(note.tags)
      ? note.tags.join(", ")
      : "";
    noteContentInput.value = note.content || "";
  } else {
    noteEditorHeading.textContent = "Neue Notiz";
    noteIdInput.value = "";
  }
  noteEditor.classList.remove("hidden");
  noteTitleInput.focus();
}

function formatNoteDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Unbekanntes Datum" :
    new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

async function deleteNote(note) {
  if (!window.confirm(`Notiz „${note.title || "Ohne Titel"}“ wirklich löschen?`)) return;
  if (window.browserAPI && typeof window.browserAPI.deleteNote === "function") {
    const result = await window.browserAPI.deleteNote(note.id);
    if (result && result.success === false) throw new Error(result.error || "Löschen fehlgeschlagen");
  } else {
    persistNotes((await loadNotes()).filter((item) => item.id !== note.id));
  }
  await renderNotes();
}

function createNoteCard(note) {
  const card = document.createElement("article");
  card.className = "note-card";
  const info = document.createElement("div");
  info.className = "note-card-information";
  const title = document.createElement("h2");
  title.className = "note-title";
  title.textContent = note.title || "Ohne Titel";
  const preview = document.createElement("p");
  preview.className = "note-preview";
  preview.textContent = note.content || "";
  const tagsContainer = document.createElement("div");
tagsContainer.className = "note-tags";

const noteTags = Array.isArray(note.tags)
  ? note.tags
  : [];

for (const tag of noteTags) {
  const tagElement =
    document.createElement("span");

  tagElement.className = "note-tag";
  tagElement.textContent = tag;

  tagsContainer.appendChild(tagElement);
}

tagsContainer.classList.toggle(
  "hidden",
  noteTags.length === 0
);

  const linkedSource = note.sourceId
    ? availableNoteSources.find((source) => String(source.id) === String(note.sourceId))
    : null;

  if (note.sourceId) {
    const sourceBox = document.createElement("div");
    sourceBox.className = "note-linked-source";
    const sourceLabel = document.createElement("span");
    sourceLabel.className = "note-linked-source-label";
    sourceLabel.textContent = linkedSource
      ? "Quelle: " + (linkedSource.title || linkedSource.domain || linkedSource.url)
      : "Verknüpfte Quelle ist nicht mehr verfügbar";
    sourceBox.appendChild(sourceLabel);

    if (linkedSource && linkedSource.url) {
      const openSourceButton = document.createElement("button");
      openSourceButton.type = "button";
      openSourceButton.className = "note-source-open-button";
      openSourceButton.textContent = "Quelle öffnen";
      openSourceButton.addEventListener("click", async () => {
        const result = await window.browserAPI.openSource(linkedSource.url);
        if (result && result.success) {
          showBrowserPage();
        } else {
          window.alert(result?.error || "Die Quelle konnte nicht geöffnet werden.");
        }
      });
      sourceBox.appendChild(openSourceButton);
    }
    info.appendChild(sourceBox);
  }

  const date = document.createElement("span");
  date.className = "note-updated-date";
  date.textContent = "Bearbeitet am " + formatNoteDate(note.updatedAt || note.createdAt);
  info.append(
    title,
    preview,
    tagsContainer,
    date
  );
  const actions = document.createElement("div");
  actions.className = "note-card-actions";
  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "note-action-button note-edit-button";
  edit.textContent = "Bearbeiten";
  edit.addEventListener("click", () => openNoteEditor(note));
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "note-action-button note-delete-button";
  remove.textContent = "Löschen";
  remove.addEventListener("click", () => deleteNote(note).catch((error) => {
    console.error(error);
    window.alert("Die Notiz konnte nicht gelöscht werden.");
  }));
  actions.append(edit, remove);
  card.append(info, actions);
  return card;
}
async function renderNotes() {
  notesList.replaceChildren();
  try {
    availableNoteSources = await window.browserAPI.loadSources();
    if (!Array.isArray(availableNoteSources)) {
      availableNoteSources = [];
    }
  } catch (error) {
    console.error("Quellen für Notizkarten konnten nicht geladen werden:", error);
    availableNoteSources = [];
  }
  const notes = await loadNotes();
  notesEmptyState.classList.toggle("hidden", notes.length > 0);
  notes.slice().sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
    .forEach((note) => notesList.appendChild(createNoteCard(note)));
}

function showNotesPage() {
  startPage.classList.add("hidden");
  sourcesPage.classList.add("hidden");
  personsPage.classList.add("hidden");
  dashboardPage.classList.add("hidden");
  downloadsPage.classList.add("hidden");
  pageInfoPage.classList.add("hidden");
  historyPage.classList.add("hidden");
  closePersonEditor();
  notesPage.classList.remove("hidden");
  updateSidebarSelection(showNotesButton);
  window.browserAPI.showInternalPage("notes");
  renderNotes().catch(console.error);
}

async function saveNote(event) {
  event.preventDefault();
  const title = noteTitleInput.value.trim();
  const content = noteContentInput.value.trim();
  const sourceId = noteSourceSelect.value || null;
  const tags = noteTagsInput.value
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag !== "");
  if (!title || !content) {
    noteFormError.textContent = "Bitte gib einen Titel und einen Inhalt ein.";
    noteFormError.classList.remove("hidden");
    return;
  }
  const id = noteIdInput.value;
  const now = new Date().toISOString();
  try {
    if (
      window.browserAPI &&
      typeof window.browserAPI.createNote === "function" &&
      typeof window.browserAPI.updateNote === "function"
    ) {
      const result = id
        ? await window.browserAPI.updateNote(id, { title, content, sourceId, tags })
        : await window.browserAPI.createNote({ title, content, sourceId, tags });

      if (!result || result.success === false) {
        throw new Error(
          result && result.error
            ? result.error
            : "Speichern fehlgeschlagen"
        );
      }
    } else {
      const notes = await loadNotes();
      const index = notes.findIndex((note) => note.id === id);
      if (index >= 0) {
        notes[index] = { ...notes[index], title, content, sourceId, tags, updatedAt: now };
      } else {
        notes.push({
          id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
          title,
          content,
          sourceId,
          tags,
          createdAt: now,
          updatedAt: now
        });
      }
      persistNotes(notes);
    }
    closeNoteEditor();
    await renderNotes();
  } catch (error) {
    console.error(error);
    noteFormError.textContent = "Die Notiz konnte nicht gespeichert werden.";
    noteFormError.classList.remove("hidden");
  }
}

function closePersonEditor() {
  if (!personEditor) return;
  personEditor.classList.add("hidden");
  personForm.reset();
  personIdInput.value = "";
  personFormError.textContent = "";
  personFormError.classList.add("hidden");
}

function openPersonEditor(person = null) {
  personForm.reset();
  personFormError.classList.add("hidden");
  personFormError.textContent = "";
  if (person) {
    personEditorHeading.textContent = "Person bearbeiten";
    personIdInput.value = person.id;
    personNameInput.value = person.name || "";
    personRoleInput.value = person.role || "";
    personUrlInput.value = person.url || "";
    personTagsInput.value = Array.isArray(person.tags) ? person.tags.join(", ") : "";
    personDescriptionInput.value = person.description || "";
  } else {
    personEditorHeading.textContent = "Neue Person";
    personIdInput.value = "";
  }
  personEditor.classList.remove("hidden");
  personNameInput.focus();
}

function getPersonInitials(name) {
  return String(name || "?")
    .trim()
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toLocaleUpperCase("de-DE") || "?";
}

async function removePerson(person) {
  if (!window.confirm(`Person „${person.name || "Ohne Namen"}“ wirklich löschen?`)) return;
  const result = await window.browserAPI.deletePerson(person.id);
  if (result && result.success === false) throw new Error(result.error || "Löschen fehlgeschlagen");
  await renderPersons();
}

function createPersonCard(person) {
  const card = document.createElement("article");
  card.className = "person-card";
  const header = document.createElement("div");
  header.className = "person-card-header";
  const avatar = document.createElement("span");
  avatar.className = "person-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = getPersonInitials(person.name);
  const heading = document.createElement("div");
  heading.className = "person-card-heading";
  const name = document.createElement("h2");
  name.className = "person-name";
  name.textContent = person.name || "Ohne Namen";
  heading.appendChild(name);
  if (person.role) {
    const role = document.createElement("span");
    role.className = "person-role";
    role.textContent = person.role;
    heading.appendChild(role);
  }
  header.append(avatar, heading);
  const description = document.createElement("p");
  description.className = "person-description";
  description.textContent = person.description || "Keine Beschreibung hinterlegt.";
  description.classList.toggle("person-description-empty", !person.description);
  const tagsContainer = document.createElement("div");
  tagsContainer.className = "person-tags";
  const personTags = Array.isArray(person.tags) ? person.tags : [];
  for (const tag of personTags) {
    const tagElement = document.createElement("span");
    tagElement.className = "person-tag";
    tagElement.textContent = tag;
    tagsContainer.appendChild(tagElement);
  }
  tagsContainer.classList.toggle("hidden", personTags.length === 0);
  const date = document.createElement("span");
  date.className = "person-updated-date";
  date.textContent = "Bearbeitet am " + formatNoteDate(person.updatedAt || person.createdAt);
  const actions = document.createElement("div");
  actions.className = "person-card-actions";
  if (person.url) {
    const open = document.createElement("button");
    open.type = "button";
    open.className = "note-action-button person-open-button";
    open.textContent = "Webseite öffnen";
    open.title = person.url;
    open.addEventListener("click", async () => {
      const result = await window.browserAPI.openSource(person.url);
      if (result && result.success) {
        showBrowserPage();
      } else {
        window.alert(result?.error || "Die Webseite konnte nicht geöffnet werden.");
      }
    });
    actions.appendChild(open);
  }
  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "note-action-button note-edit-button";
  edit.textContent = "Bearbeiten";
  edit.addEventListener("click", () => openPersonEditor(person));
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "note-action-button note-delete-button";
  remove.textContent = "Löschen";
  remove.addEventListener("click", () => removePerson(person).catch((error) => {
    console.error(error);
    window.alert("Die Person konnte nicht gelöscht werden.");
  }));
  actions.append(edit, remove);
  card.append(header, description, tagsContainer, date, actions);
  return card;
}

async function renderPersons() {
  personsList.replaceChildren();
  const persons = await window.browserAPI.loadPersons();
  const personList = Array.isArray(persons) ? persons : [];
  personsEmptyState.classList.toggle("hidden", personList.length > 0);
  personList
    .slice()
    .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "de-DE"))
    .forEach((person) => personsList.appendChild(createPersonCard(person)));
}

function showPersonsPage() {
  startPage.classList.add("hidden");
  sourcesPage.classList.add("hidden");
  notesPage.classList.add("hidden");
  dashboardPage.classList.add("hidden");
  downloadsPage.classList.add("hidden");
  pageInfoPage.classList.add("hidden");
  historyPage.classList.add("hidden");
  closeNoteEditor();
  personsPage.classList.remove("hidden");
  updateSidebarSelection(showPersonsButton);
  window.browserAPI.showInternalPage("persons");
  renderPersons().catch(console.error);
}

async function savePerson(event) {
  event.preventDefault();
  const name = personNameInput.value.trim();
  const role = personRoleInput.value.trim();
  const url = personUrlInput.value.trim();
  const description = personDescriptionInput.value.trim();
  const tags = personTagsInput.value
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag !== "");
  if (!name) {
    personFormError.textContent = "Bitte gib einen Namen ein.";
    personFormError.classList.remove("hidden");
    return;
  }
  const id = personIdInput.value;
  try {
    const result = id
      ? await window.browserAPI.updatePerson(id, { name, role, url, description, tags })
      : await window.browserAPI.createPerson({ name, role, url, description, tags });
    if (!result || result.success === false) {
      throw new Error(result && result.error ? result.error : "Speichern fehlgeschlagen");
    }
    closePersonEditor();
    await renderPersons();
  } catch (error) {
    console.error(error);
    personFormError.textContent = error.message || "Die Person konnte nicht gespeichert werden.";
    personFormError.classList.remove("hidden");
  }
}

function createDashboardListItem(label, meta, onClick) {
  const item = document.createElement("button");
  item.type = "button";
  item.className = "dashboard-list-item";
  const title = document.createElement("span");
  title.className = "dashboard-list-item-title";
  title.textContent = label;
  const metaElement = document.createElement("span");
  metaElement.className = "dashboard-list-item-meta";
  metaElement.textContent = meta;
  item.append(title, metaElement);
  item.addEventListener("click", onClick);
  return item;
}

function fillDashboardList(container, items, emptyText) {
  container.replaceChildren();
  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "dashboard-empty-text";
    empty.textContent = emptyText;
    container.appendChild(empty);
    return;
  }
  for (const item of items) container.appendChild(item);
}

function getDashboardTagCounts(entries) {
  const counts = new Map();
  for (const entry of entries) {
    const tags = Array.isArray(entry.tags) ? entry.tags : [];
    for (const tag of tags) {
      const key = String(tag).toLocaleLowerCase("de-DE");
      const existing = counts.get(key);
      if (existing) existing.count += 1;
      else counts.set(key, { label: String(tag), count: 1 });
    }
  }
  return Array.from(counts.values()).sort(
    (a, b) => b.count - a.count || a.label.localeCompare(b.label, "de-DE")
  );
}

async function renderDashboard() {
  const [sources, notes, persons] = await Promise.all([
    window.browserAPI.loadSources().catch(() => []),
    loadNotes().catch(() => []),
    window.browserAPI.loadPersons().catch(() => [])
  ]);
  const sourceList = Array.isArray(sources) ? sources : [];
  const noteList = Array.isArray(notes) ? notes : [];
  const personList = Array.isArray(persons) ? persons : [];
  const tagCounts = getDashboardTagCounts([...sourceList, ...noteList, ...personList]);
  const workspaceName = activeWorkspaceName ? activeWorkspaceName.textContent.trim() : "";
  dashboardSummary.textContent = workspaceName
    ? `Übersicht über den Workspace „${workspaceName}“.`
    : "Übersicht über Tabs, Quellen, Notizen und Personen dieses Workspaces.";
  dashboardTabsCount.textContent = String(currentTabs.length);
  dashboardSourcesCount.textContent = String(sourceList.length);
  dashboardNotesCount.textContent = String(noteList.length);
  dashboardPersonsCount.textContent = String(personList.length);
  dashboardTagsCount.textContent = String(tagCounts.length);
  const byDateDesc = (field) => (a, b) => new Date(b[field]) - new Date(a[field]);
  fillDashboardList(
    dashboardRecentSources,
    sourceList.slice().sort(byDateDesc("savedAt")).slice(0, 5).map((source) =>
      createDashboardListItem(
        source.title || source.domain || source.url || "Unbenannte Quelle",
        source.domain || formatSourceDate(source.savedAt),
        async () => {
          const result = await window.browserAPI.openSource(source.url);
          if (result && result.success) showBrowserPage();
          else window.alert(result?.error || "Die Quelle konnte nicht geöffnet werden.");
        }
      )
    ),
    "Noch keine Quellen gespeichert."
  );
  fillDashboardList(
    dashboardRecentNotes,
    noteList.slice()
      .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
      .slice(0, 5)
      .map((note) => createDashboardListItem(note.title || "Ohne Titel", formatNoteDate(note.updatedAt || note.createdAt), showNotesPage)),
    "Noch keine Notizen erstellt."
  );
  fillDashboardList(
    dashboardRecentPersons,
    personList.slice().sort(byDateDesc("createdAt")).slice(0, 5)
      .map((person) => createDashboardListItem(
        person.name || "Ohne Namen",
        person.role || formatNoteDate(person.createdAt),
        showPersonsPage
      )),
    "Noch keine Personen erfasst."
  );
  dashboardTopTags.replaceChildren();
  if (tagCounts.length === 0) {
    const empty = document.createElement("p");
    empty.className = "dashboard-empty-text";
    empty.textContent = "Noch keine Tags vergeben.";
    dashboardTopTags.appendChild(empty);
  } else {
    for (const { label, count } of tagCounts.slice(0, 12)) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "dashboard-tag-chip";
      chip.textContent = `${label} · ${count}`;
      chip.title = `Alle Einträge mit dem Tag „${label}“ anzeigen`;
      chip.addEventListener("click", showSourcesPage);
      dashboardTopTags.appendChild(chip);
    }
  }
}

function showDashboardPage() {
  startPage.classList.add("hidden");
  sourcesPage.classList.add("hidden");
  notesPage.classList.add("hidden");
  personsPage.classList.add("hidden");
  downloadsPage.classList.add("hidden");
  pageInfoPage.classList.add("hidden");
  historyPage.classList.add("hidden");
  closeNoteEditor();
  closePersonEditor();
  dashboardPage.classList.remove("hidden");
  updateSidebarSelection(showDashboardButton);
  window.browserAPI.showInternalPage("dashboard");
  renderDashboard().catch(console.error);
}

function formatBytes(bytes) {
  const value = Number(bytes) || 0;
  if (value < 1024) return value + " B";
  const units = ["KB", "MB", "GB", "TB"];
  let size = value / 1024;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) { size /= 1024; unitIndex += 1; }
  return size.toFixed(size >= 100 ? 0 : 1) + " " + units[unitIndex];
}

function updateDownloadsBadge(downloadList) {
  const activeCount = downloadList.filter((d) => d.state === "progress").length;
  downloadsBadge.textContent = String(activeCount);
  downloadsBadge.classList.toggle("hidden", activeCount === 0);
}

function downloadStateLabel(download) {
  if (download.state === "completed") return "Abgeschlossen";
  if (download.state === "cancelled") return "Abgebrochen";
  if (download.state === "interrupted") return "Fehlgeschlagen";
  return download.isPaused ? "Pausiert" : "Läuft";
}

async function runDownloadAction(action) {
  try {
    const result = await action();
    if (result && result.success === false) window.alert(result.error || "Die Aktion ist fehlgeschlagen.");
  } catch (error) {
    console.error(error);
    window.alert("Die Aktion ist fehlgeschlagen.");
  }
}

function createDownloadActionButton(label, onClick, className = "note-action-button") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.addEventListener("click", () => runDownloadAction(onClick));
  return button;
}

function createDownloadCard(download) {
  const card = document.createElement("article");
  card.className = "download-card";
  const info = document.createElement("div");
  info.className = "download-card-main";
  const icon = document.createElement("span");
  icon.className = "download-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.appendChild(createAppIcon("download"));
  const text = document.createElement("div");
  text.className = "download-text";
  const filename = document.createElement("h2");
  filename.className = "download-filename";
  filename.textContent = download.filename || "Unbenannte Datei";
  filename.title = download.savePath || download.url || "";
  const meta = document.createElement("p");
  meta.className = "download-meta";
  const sizeText = download.totalBytes > 0
    ? `${formatBytes(download.receivedBytes)} von ${formatBytes(download.totalBytes)}`
    : formatBytes(download.receivedBytes);
  meta.textContent = [downloadStateLabel(download), sizeText, download.domain || ""].filter(Boolean).join(" · ");
  text.append(filename, meta);
  info.append(icon, text);
  const progress = document.createElement("div");
  progress.className = "download-progress";
  progress.setAttribute("role", "progressbar");
  const percent = download.totalBytes > 0 ? Math.min(100, Math.round((download.receivedBytes / download.totalBytes) * 100)) : (download.state === "completed" ? 100 : 0);
  progress.setAttribute("aria-valuemin", "0");
  progress.setAttribute("aria-valuemax", "100");
  progress.setAttribute("aria-valuenow", String(percent));
  const fill = document.createElement("div");
  fill.className = "download-progress-fill";
  fill.style.width = percent + "%";
  progress.appendChild(fill);
  const date = document.createElement("span");
  date.className = "download-date";
  date.textContent = "Gestartet am " + formatNoteDate(download.startedAt);
  const actions = document.createElement("div");
  actions.className = "download-actions";
  if (download.state === "progress") {
    actions.appendChild(createDownloadActionButton(
      download.isPaused ? "Fortsetzen" : "Anhalten",
      () => download.isPaused ? window.browserAPI.resumeDownload(download.id) : window.browserAPI.pauseDownload(download.id)
    ));
    actions.appendChild(createDownloadActionButton("Abbrechen", () => window.browserAPI.cancelDownload(download.id), "note-action-button note-delete-button"));
  } else {
    if (download.state === "completed") {
      actions.appendChild(createDownloadActionButton("Öffnen", () => window.browserAPI.openDownload(download.id), "note-action-button note-open-button"));
    }
    if (download.savePath) {
      actions.appendChild(createDownloadActionButton("Im Ordner anzeigen", () => window.browserAPI.showDownload(download.id)));
    }
    actions.appendChild(createDownloadActionButton("Entfernen", () => window.browserAPI.removeDownload(download.id), "note-action-button note-delete-button"));
  }
  card.append(info, progress, date, actions);
  return card;
}

async function renderDownloads(downloadList) {
  const resolvedList = Array.isArray(downloadList) ? downloadList : await window.browserAPI.loadDownloads();
  currentDownloads = Array.isArray(resolvedList) ? resolvedList : [];
  updateDownloadsBadge(currentDownloads);
  downloadsList.replaceChildren();
  downloadsEmptyState.classList.toggle("hidden", currentDownloads.length > 0);
  for (const download of currentDownloads) downloadsList.appendChild(createDownloadCard(download));
}

function showDownloadsPage() {
  startPage.classList.add("hidden");
  sourcesPage.classList.add("hidden");
  notesPage.classList.add("hidden");
  personsPage.classList.add("hidden");
  dashboardPage.classList.add("hidden");
  pageInfoPage.classList.add("hidden");
  historyPage.classList.add("hidden");
  closeNoteEditor();
  closePersonEditor();
  downloadsPage.classList.remove("hidden");
  updateSidebarSelection(showDownloadsButton);
  window.browserAPI.showInternalPage("downloads");
  renderDownloads().catch(console.error);
}

function updateZoomDisplay() {
  pageInfoZoom.textContent = Math.round(currentZoomFactor * 100) + " %";
}

async function changeZoom(delta) {
  const nextFactor = Math.max(0.25, Math.min(5, Math.round((currentZoomFactor + delta) * 100) / 100));
  const result = await window.browserAPI.setZoom(nextFactor);
  if (result && result.success) {
    currentZoomFactor = result.zoomFactor;
    updateZoomDisplay();
  } else if (result?.error) {
    window.alert(result.error);
  }
}

async function renderPageInfo() {
  const info = await window.browserAPI.getPageInfo();
  currentPageInfo = info && info.success ? info : null;
  const hasPage = Boolean(currentPageInfo?.url);
  pageInfoEmptyState.classList.toggle("hidden", hasPage);
  pageInfoContent.classList.toggle("hidden", !hasPage);
  if (!hasPage) return;
  currentZoomFactor = Number(info.zoomFactor) || 1;
  updateZoomDisplay();
  pageInfoTitle.textContent = info.title || "Unbenannte Seite";
  pageInfoDomain.textContent = info.domain || "Unbekannte Domain";
  pageInfoUrl.textContent = info.url;
  pageInfoOrigin.textContent = info.origin || "—";
  pageInfoProtocol.textContent = info.protocol || "—";
  pageInfoStatus.textContent = info.isLoading ? "Seite wird geladen" : "Seite geladen";
  pageInfoSecurity.textContent = info.isSecure ? "Sichere Verbindung (HTTPS)" : "Unverschlüsselte Verbindung";
  pageInfoSecurity.classList.toggle("page-info-security-secure", Boolean(info.isSecure));
  pageInfoSecurity.classList.toggle("page-info-security-insecure", !info.isSecure);
  const hasFavicon = Boolean(info.favicon);
  pageInfoFavicon.classList.toggle("hidden", !hasFavicon);
  pageInfoFaviconPlaceholder.classList.toggle("hidden", hasFavicon);
  if (hasFavicon) pageInfoFavicon.src = info.favicon;
}

function showPageInfoPage() {
  historyPage.classList.add("hidden");
  startPage.classList.add("hidden");
  sourcesPage.classList.add("hidden");
  notesPage.classList.add("hidden");
  personsPage.classList.add("hidden");
  dashboardPage.classList.add("hidden");
  downloadsPage.classList.add("hidden");
  closeNoteEditor();
  closePersonEditor();
  pageInfoPage.classList.remove("hidden");
  updateSidebarSelection(null);
  window.browserAPI.showInternalPage("page-info");
  renderPageInfo().catch(console.error);
}

function renderHistoryList() {
  const query = historySearchInput.value.trim().toLocaleLowerCase("de-DE");
  const entries = currentHistory.filter((entry) => {
    if (!query) return true;
    return [entry.title, entry.url, entry.domain]
      .some((text) => String(text || "").toLocaleLowerCase("de-DE").includes(query));
  });
  historyList.replaceChildren();
  historyEmptyState.classList.toggle("hidden", entries.length > 0);
  historyEmptyText.textContent = currentHistory.length === 0
    ? "Besuchte Webseiten erscheinen hier automatisch."
    : "Keine Einträge entsprechen deiner Suche.";
  for (const entry of entries) {
    const item = document.createElement("article");
    item.className = "history-item";
    const openButton = document.createElement("button");
    openButton.type = "button";
    openButton.className = "history-open";
    const title = document.createElement("span");
    title.className = "history-title";
    title.textContent = entry.title || entry.domain || entry.url;
    const url = document.createElement("span");
    url.className = "history-url";
    url.textContent = entry.url;
    const meta = document.createElement("span");
    meta.className = "history-meta";
    meta.textContent = [entry.domain, formatNoteDate(entry.visitedAt)].filter(Boolean).join(" · ");
    openButton.append(title, url, meta);
    openButton.addEventListener("click", async () => {
      const result = await window.browserAPI.openSource(entry.url);
      if (result && result.success) showBrowserPage();
      else window.alert(result?.error || "Die Seite konnte nicht geöffnet werden.");
    });
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "icon-button history-delete";
    removeButton.appendChild(createAppIcon("x"));
    removeButton.title = "Eintrag entfernen";
    removeButton.setAttribute("aria-label", "Verlaufseintrag entfernen");
    removeButton.addEventListener("click", async () => {
      await window.browserAPI.deleteHistoryEntry(entry.id);
      currentHistory = currentHistory.filter((itemEntry) => itemEntry.id !== entry.id);
      renderHistoryList();
    });
    item.append(openButton, removeButton);
    historyList.appendChild(item);
  }
}

async function renderHistory() {
  const entries = await window.browserAPI.loadHistory();
  currentHistory = Array.isArray(entries) ? entries : [];
  renderHistoryList();
}

function showHistoryPage() {
  startPage.classList.add("hidden");
  sourcesPage.classList.add("hidden");
  notesPage.classList.add("hidden");
  personsPage.classList.add("hidden");
  dashboardPage.classList.add("hidden");
  downloadsPage.classList.add("hidden");
  pageInfoPage.classList.add("hidden");
  closeNoteEditor();
  closePersonEditor();
  historyPage.classList.remove("hidden");
  updateSidebarSelection(showHistoryButton);
  window.browserAPI.showInternalPage("history");
  renderHistory().catch(console.error);
}

function runFind(forward = true, findNext = false) {
  const text = findInput.value.trim();
  if (!text) {
    findResults.textContent = "–";
    window.browserAPI.stopFind();
    return;
  }
  window.browserAPI.findInPage(text, { forward, findNext });
}

function openFindBar() {
  if (historyPage.classList.contains("hidden") && sourcesPage.classList.contains("hidden") && notesPage.classList.contains("hidden") && personsPage.classList.contains("hidden") && dashboardPage.classList.contains("hidden") && downloadsPage.classList.contains("hidden") && pageInfoPage.classList.contains("hidden")) {
    // Browser ist sichtbar, nichts zu tun.
  } else {
    showBrowserPage();
  }
  findBarOpen = true;
  findBar.classList.remove("hidden");
  navigationBar.classList.add("find-open");
  findInput.focus();
  findInput.select();
  if (findInput.value.trim()) runFind(true, false);
}

function closeFindBar() {
  findBarOpen = false;
  findBar.classList.add("hidden");
  navigationBar.classList.remove("find-open");
  window.browserAPI.stopFind();
}

function findNextFromShortcut() {
  if (!findBarOpen) {
    openFindBar();
    return;
  }
  runFind(true, true);
}

function navigate(input) {
  const cleanedInput = input.trim();

  if (cleanedInput === "") {
    return;
  }

  window.browserAPI.navigate(cleanedInput);
}

async function saveCurrentSource() {
  saveSourceButton.disabled = true;
  saveSourceButton.textContent =
    "Wird gespeichert...";

  try {
    const result =
      await window.browserAPI.saveCurrentSource();

    if (!result || !result.success) {
      const errorMessage =
        result && result.error
          ? result.error
          : "Die Quelle konnte nicht gespeichert werden.";

      window.alert(errorMessage);
      return;
    }

    window.alert(
      "Die Webseite wurde als Quelle gespeichert."
    );
    if (
      !sourcesPage.classList.contains(
        "hidden"
      )
    ) {
      await renderSources();
    }
  } catch (error) {
    console.error(
      "Quelle konnte nicht gespeichert werden:",
      error
    );

    window.alert(
      "Beim Speichern der Quelle ist ein Fehler aufgetreten."
    );
  } finally {
    saveSourceButton.disabled = false;
    saveSourceButton.textContent =
      "Quelle speichern";
  }
}

function createTabElement(tab) {
  const tabElement =
    document.createElement("div");

  tabElement.className = "tab";
  tabElement.dataset.tabId = tab.id;
  tabElement.setAttribute("role", "tab");

  if (tab.isActive) {
    tabElement.classList.add("active");
    tabElement.setAttribute(
      "aria-selected",
      "true"
    );
  } else {
    tabElement.setAttribute(
      "aria-selected",
      "false"
    );
  }

  const tabIcon =
    document.createElement("span");

  tabIcon.className = "tab-icon";

  if (tab.isLoading) {
    tabIcon.classList.add("loading", "app-icon", "icon-loader-circle");
  } else if (tab.url === "") {
    tabIcon.classList.add("app-icon", "icon-house");
  } else {
    tabIcon.classList.add("app-icon", "icon-globe");
  }

  const tabTitle =
    document.createElement("span");

  tabTitle.className = "tab-title";
  tabTitle.textContent =
    tab.title || "Neuer Tab";

  const closeButton =
    document.createElement("button");

  closeButton.className = "tab-close";
  closeButton.type = "button";
  closeButton.appendChild(createAppIcon("x"));
  closeButton.title = "Tab schließen";

  closeButton.setAttribute(
    "aria-label",
    "Tab schließen"
  );

  tabElement.appendChild(tabIcon);
  tabElement.appendChild(tabTitle);
  tabElement.appendChild(closeButton);

  tabElement.addEventListener(
    "click",
    () => {
      window.browserAPI.switchTab(tab.id);
    }
  );

  closeButton.addEventListener(
    "click",
    (event) => {
      event.stopPropagation();

      window.browserAPI.closeTab(tab.id);
    }
  );

  return tabElement;
}

function createAppIcon(iconName, extraClass = "") {
  const icon = document.createElement("span");
  icon.className = `app-icon icon-${iconName} ${extraClass}`.trim();
  icon.setAttribute("aria-hidden", "true");
  return icon;
}

function renderTabs(tabData) {
  activeTabId = tabData.activeTabId;
  currentTabs = Array.isArray(tabData.tabs) ? tabData.tabs : [];

  tabsContainer.replaceChildren();

  for (const tab of tabData.tabs) {
    const tabElement =
      createTabElement(tab);

    tabsContainer.appendChild(tabElement);
  }

  const activeTabElement =
    tabsContainer.querySelector(".tab.active");

  if (activeTabElement) {
    activeTabElement.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest"
    });
  }
}

addressBar.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Enter") {
      navigate(addressBar.value);
      return;
    }

    if (
      event.metaKey &&
      !event.shiftKey &&
      event.key.toLowerCase() === "z"
    ) {
      event.preventDefault();
      document.execCommand("undo");
    }

    if (
      event.metaKey &&
      event.shiftKey &&
      event.key.toLowerCase() === "z"
    ) {
      event.preventDefault();
      document.execCommand("redo");
    }
  }
);

addressBar.addEventListener(
  "focus",
  () => {
    addressBar.select();
  }
);

startSearchInput.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Enter") {
      const input =
        startSearchInput.value.trim();

      if (input === "") {
        return;
      }

      addressBar.value = input;
      navigate(input);
    }
  }
);

homeButton.addEventListener(
  "click",
  () => {
    closeFindBar();
    showBrowserPage();
    window.browserAPI.goHome();
  }
);

backButton.addEventListener(
  "click",
  () => {
    window.browserAPI.goBack();
  }
);

forwardButton.addEventListener(
  "click",
  () => {
    window.browserAPI.goForward();
  }
);

reloadButton.addEventListener(
  "click",
  () => {
    window.browserAPI.reload();
  }
);

newTabButton.addEventListener(
  "click",
  () => {
    window.browserAPI.createTab();
  }
);

saveSourceButton.addEventListener(
  "click",
  () => {
    saveCurrentSource();
  }
);

showNotesButton.addEventListener("click", showNotesPage);
showPersonsButton.addEventListener("click", showPersonsPage);
newPersonButton.addEventListener("click", () => openPersonEditor());
createFirstPersonButton.addEventListener("click", () => openPersonEditor());
closePersonEditorButton.addEventListener("click", closePersonEditor);
cancelPersonButton.addEventListener("click", closePersonEditor);
returnToBrowserFromPersonsButton.addEventListener("click", showBrowserPage);
personForm.addEventListener("submit", savePerson);
showDashboardButton.addEventListener("click", showDashboardPage);
returnToBrowserFromDashboardButton.addEventListener("click", showBrowserPage);
dashboardNewNoteButton.addEventListener("click", () => { showNotesPage(); openNoteEditor(); });
dashboardNewPersonButton.addEventListener("click", () => { showPersonsPage(); openPersonEditor(); });
dashboardSaveSourceButton.addEventListener("click", saveCurrentSource);
findButton.addEventListener("click", () => {
  if (findBarOpen) closeFindBar();
  else openFindBar();
});
findPrevButton.addEventListener("click", () => runFind(false, true));
findNextButton.addEventListener("click", () => runFind(true, true));
findCloseButton.addEventListener("click", closeFindBar);
findInput.addEventListener("input", () => runFind(true, false));
findInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    runFind(!event.shiftKey, true);
  }
  if (event.key === "Escape") {
    event.preventDefault();
    closeFindBar();
    addressBar.focus();
  }
});
showHistoryButton.addEventListener("click", showHistoryPage);
historyButton.addEventListener("click", showHistoryPage);
returnToBrowserFromHistoryButton.addEventListener("click", showBrowserPage);
historySearchInput.addEventListener("input", renderHistoryList);
clearHistoryButton.addEventListener("click", async () => {
  if (!window.confirm("Gesamten Verlauf dieses Workspaces löschen?")) return;
  await window.browserAPI.clearHistory();
  currentHistory = [];
  renderHistoryList();
});
pageInfoButton.addEventListener("click", showPageInfoPage);
returnToBrowserFromPageInfoButton.addEventListener("click", showBrowserPage);
zoomOutButton.addEventListener("click", () => changeZoom(-0.1));
zoomInButton.addEventListener("click", () => changeZoom(0.1));
zoomResetButton.addEventListener("click", async () => {
  const result = await window.browserAPI.setZoom(1);
  if (result?.success) { currentZoomFactor = 1; updateZoomDisplay(); }
});
copyPageUrlButton.addEventListener("click", async () => {
  if (!currentPageInfo?.url) return;
  await navigator.clipboard.writeText(currentPageInfo.url);
  const previousLabel = copyPageUrlButton.textContent;
  copyPageUrlButton.textContent = "URL kopiert";
  window.setTimeout(() => { copyPageUrlButton.textContent = previousLabel; }, 1600);
});
saveSourceFromInfoButton.addEventListener("click", saveCurrentSource);
openPageInNewTabButton.addEventListener("click", async () => {
  const result = await window.browserAPI.openCurrentInNewTab();
  if (result?.success) showBrowserPage();
  else window.alert(result?.error || "Die Seite konnte nicht in einem neuen Tab geöffnet werden.");
});
reloadFromInfoButton.addEventListener("click", () => {
  showBrowserPage();
  window.browserAPI.reload();
});
pageInfoFavicon.addEventListener("error", () => {
  pageInfoFavicon.classList.add("hidden");
  pageInfoFaviconPlaceholder.classList.remove("hidden");
});
showDownloadsButton.addEventListener("click", showDownloadsPage);
downloadsButton.addEventListener("click", showDownloadsPage);
returnToBrowserFromDownloadsButton.addEventListener("click", showBrowserPage);
clearFinishedDownloadsButton.addEventListener("click", async () => {
  for (const download of currentDownloads.filter((d) => d.state !== "progress")) {
    await window.browserAPI.removeDownload(download.id).catch(() => null);
  }
  renderDownloads().catch(console.error);
});
for (const card of dashboardStatCards) {
  card.addEventListener("click", () => {
    const target = card.dataset.dashboardTarget;
    if (target === "sources") showSourcesPage();
    else if (target === "notes") showNotesPage();
    else if (target === "persons") showPersonsPage();
    else showBrowserPage();
  });
}
newNoteButton.addEventListener("click", () => openNoteEditor());
createFirstNoteButton.addEventListener("click", () => openNoteEditor());
closeNoteEditorButton.addEventListener("click", closeNoteEditor);
cancelNoteButton.addEventListener("click", closeNoteEditor);
returnToBrowserFromNotesButton.addEventListener("click", showBrowserPage);
noteForm.addEventListener("submit", saveNote);
sourceTagForm.addEventListener(
  "submit",
  saveSourceTags
);

closeSourceTagEditorButton.addEventListener(
  "click",
  closeSourceTagEditor
);

cancelSourceTagsButton.addEventListener(
  "click",
  closeSourceTagEditor
);

sourceTagEditor.addEventListener(
  "click",
  (event) => {
    if (event.target === sourceTagEditor) {
      closeSourceTagEditor();
    }
  }
);
noteEditor.addEventListener("click", (event) => {
  if (event.target === noteEditor) closeNoteEditor();
});
personEditor.addEventListener("click", (event) => {
  if (event.target === personEditor) closePersonEditor();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (findBarOpen) {
      closeFindBar();
      return;
    }
    if (
      !sourceTagEditor.classList.contains(
        "hidden"
      )
    ) {
      closeSourceTagEditor();
      return;
    }

  if (!personEditor.classList.contains("hidden")) {
    closePersonEditor();
    return;
  }
  closeNoteEditor();
}
});

showSourcesButton.addEventListener(
  "click",
  () => {
    showSourcesPage();
  }
);

returnToBrowserButton.addEventListener(
  "click",
  () => {
    showBrowserPage();
  }
);

browserSidebarButton.addEventListener(
  "click",
  () => {
    showBrowserPage();
  }
);

showWorkspacesButton.addEventListener(
  "click",
  () => {
    window.browserAPI.showWorkspaceSelection();
  }
);

window.browserAPI.onPageUpdated(
  (pageData) => {
    if (pageData.tabId !== activeTabId) {
      return;
    }

    addressBar.value = pageData.url || "";

    const pageTitle =
      pageData.title || "Neuer Tab";

    document.title =
      pageTitle + " - Research Browser";

    backButton.disabled =
      !pageData.canGoBack;

    forwardButton.disabled =
      !pageData.canGoForward;

    if (!pageData.hasPage) {
  startSearchInput.value = "";
  addressBar.value = "";

  if (
    sourcesPage.classList.contains(
      "hidden"
    ) &&
    notesPage.classList.contains(
      "hidden"
    ) &&
    personsPage.classList.contains(
      "hidden"
    ) &&
    dashboardPage.classList.contains(
      "hidden"
    ) &&
    downloadsPage.classList.contains(
      "hidden"
    ) &&
    pageInfoPage.classList.contains(
      "hidden"
    ) &&
    historyPage.classList.contains(
      "hidden"
    )
  ) {
    startPage.classList.remove(
      "hidden"
    );

    addressBar.focus();
    addressBar.select();
  }

  return;
}

startPage.classList.add("hidden");
  }
);

window.browserAPI.onLoadingChanged(
  (isLoading) => {
    loadingBar.classList.toggle(
      "active",
      isLoading
    );

    reloadButton.classList.toggle(
      "loading",
      isLoading
    );

    if (isLoading) {
      reloadButton.setAttribute(
        "aria-label",
        "Webseite wird geladen"
      );

      reloadButton.title =
        "Webseite wird geladen";
    } else {
      reloadButton.setAttribute(
        "aria-label",
        "Neu laden"
      );

      reloadButton.title = "Neu laden";
    }
  }
);

window.browserAPI.onFoundInPage((result) => {
  if (!findInput.value.trim()) findResults.textContent = "–";
  else if (result && result.matches > 0) findResults.textContent = `${result.activeMatchOrdinal}/${result.matches}`;
  else findResults.textContent = "0/0";
});

window.browserAPI.onToggleFind(() => {
  if (findBarOpen) {
    closeFindBar();
    addressBar.focus();
  } else {
    openFindBar();
  }
});

window.browserAPI.onFindNext(findNextFromShortcut);

window.browserAPI.onDownloadsUpdated((downloadList) => {
  currentDownloads = Array.isArray(downloadList) ? downloadList : [];
  updateDownloadsBadge(currentDownloads);
  if (!downloadsPage.classList.contains("hidden")) {
    renderDownloads(currentDownloads).catch(console.error);
  }
});

window.browserAPI.onTabsUpdated(
  (tabData) => {
    renderTabs(tabData);
  }
);
window.browserAPI.onFocusAddressBar(
  () => {
    addressBar.focus();
    addressBar.select();
  }
);
window.browserAPI.onActiveWorkspaceChanged(
  (workspace) => {
    if (!workspace || !workspace.name) {
      return;
    }

    activeWorkspaceName.textContent =
      workspace.name;
  }
);
window.browserAPI.browserReady();