// renderHeader.js
import { createHeader } from "./components/header.js";
import { AppManager } from "./state.js";
import { renderUI } from "./renderUI.js";
import { showToast } from "./components/toast.js";
import { deleteModal } from "./components/deleteModal.js";
import { saveView } from "./UiView.js";

export function renderHeader(project) {
  const mainEl = document.querySelector("main");
  const existingHeader = document.querySelector(".td-main-header");

  const deleteHandler = (id) => {
    AppManager.deleteProjectfromLibrary(id);
    const library = AppManager.getProjectLibrary();
    let currentView = library[0]
    renderUI(currentView);
    saveView(currentView);
    showToast("Task deleted");
  };

  const onDeleteClick = (project, deleteFunction) => {
    const container = document.querySelector(".container");
    const deleteOverlay = document.querySelector(".delete-overlay");
    const modal = deleteModal(project);
    container.append(modal);
    deleteOverlay.classList.add("active");

    function handleClick(e) {
      if (
        e.target.closest(".cancel-btn") ||
        e.target.closest(".delete-overlay")
      ) {
        if (modal) {
          modal.remove();
          deleteOverlay.classList.remove("active");
          document.removeEventListener("click", handleClick);
        }
      }
      if (e.target.closest(".delete-btn")) {
        modal.remove();
        deleteOverlay.classList.remove("active");
        deleteFunction(project.id);
        document.removeEventListener("click", handleClick);
      }
    }

    document.addEventListener("click", handleClick);
  };

  const newHeader = createHeader(project, {
    onDelete: deleteHandler,
    onClick: onDeleteClick,
  });

  if (existingHeader) {
    existingHeader.replaceWith(newHeader);
  } else {
    mainEl.prepend(newHeader);
  }
}
