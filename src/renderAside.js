import { aside } from "./components/aside.js";

export function renderMenu() {
  const appContainer = document.querySelector(".td-sidebar-top");
  const oldMenu = document.querySelector("td-project-menu");

  const newMenu = aside();

  if (oldMenu) {
    appContainer.replaceChild(newMenu, oldMenu);
  } else {
    appContainer.prepend(newMenu);
  }

}

