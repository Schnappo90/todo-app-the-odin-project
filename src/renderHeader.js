import { createHeader } from "./components/header.js";

export function renderHeader(project) {
    const headerContainer = document.querySelector('main');
    const oldHeader = document.querySelector('.td-main-header');

    const newHeader = createHeader(project, {
      onDelete: (id) => {
        app.deleteProjectfromLibrary(id)
        renderUI();
      } 
    });

    if(oldHeader) {
        headerContainer.replaceChild(newHeader, oldHeader)
    } else {
        headerContainer.prepend(newHeader);
    }
}