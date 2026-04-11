// renderAside.js
import { aside, createProjectList } from "./components/aside.js";
import { AppManager } from "./state.js";

/**
 * Updates the visual 'active' state of project buttons.
 */
function updateActiveStyle(container, activeId) {
  const allBtns = container.querySelectorAll('.td-project');
  allBtns.forEach(btn => {
    const isActive = btn.dataset.id === activeId;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-current', isActive ? 'true' : 'false');
  });
}

/**
 * Replaces the inner list of projects and refreshes styles.
 */
function refreshProjectList(asideEl, projects, activeId) {
  const projectListContainer = asideEl.querySelector(".td-project-menu");
  if (projectListContainer) {
    projectListContainer.innerHTML = "";
    projectListContainer.append(createProjectList(projects, activeId));
    updateActiveStyle(asideEl, activeId);
  }
}

/**
 * Main function to render or update the side menu.
 */
export function renderMenu(activeId = 'inbox-01') {
  const projects = AppManager.getProjectLibrary();
  const appContainer = document.querySelector(".container");
  let asideEl = document.querySelector("aside");

  // 1. Initialize shell if it doesn't exist
  if (!asideEl) {
    asideEl = aside(projects);
    appContainer.prepend(asideEl);
    
    // Add event listener once to the parent
    asideEl.addEventListener("click", (e) => {
      const button = e.target.closest('.td-project');
      if (button) {
        updateActiveStyle(asideEl, button.dataset.id);
      }
    });
  }
  
  // 2. Always refresh the list and styles, regardless of shell existence
  refreshProjectList(asideEl, projects, activeId);
}