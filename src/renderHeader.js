// renderHeader.js
import { createHeader } from "./components/header.js";
import { AppManager } from "./state.js";
import { renderUI } from "./renderUI.js"; 
import { showToast } from "./components/toast.js";

export function renderHeader(project) {
  const mainEl = document.querySelector("main");
  const existingHeader = document.querySelector(".td-main-header");

  const deleteHandler = (id) => {
    AppManager.deleteProjectfromLibrary(id);
    const library = AppManager.getProjectLibrary();
    showToast("Project deleted")
    // After delete, default to the first project (Inbox)
    renderUI(library[0]); 
  };


  const newHeader = createHeader(project, { onDelete: deleteHandler });

  if (existingHeader) {
    existingHeader.replaceWith(newHeader);
  } else {
    mainEl.prepend(newHeader);
  }
}