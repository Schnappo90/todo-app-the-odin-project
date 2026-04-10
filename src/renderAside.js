// renderAside.js
import { aside, createProjectList } from "./components/aside.js";
import { AppManager } from "./state.js";

function updateActiveStyle(container, activeId) {
  const allBtns = container.querySelectorAll('.td-project');
  allBtns.forEach(btn => {
    const isActive = btn.dataset.id === activeId;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-current', isActive ? 'true' : 'false');
  });
}

export function renderMenu(activeId = 'inbox-01') {
  const projects = AppManager.getProjectLibrary();

  const appContainer = document.querySelector(".container");
  let asideEl = document.querySelector("aside");

  if (!asideEl) {
    asideEl = aside(projects);
    appContainer.prepend(asideEl);

    asideEl.addEventListener("click", (e) => {
      const button = e.target.closest('.td-project');
      if (!button) return;
    updateActiveStyle(asideEl, button.dataset.id)
    });
  } else {
    const projectListContainer = asideEl.querySelector(".td-project-menu");
    
    if(projectListContainer){
      projectListContainer.innerHTML = "";
      const updatedListItems = createProjectList(projects, activeId);
      projectListContainer.append(updatedListItems);

      // updateActiveStyle(asideEl, activeId)

    }
  }
}
