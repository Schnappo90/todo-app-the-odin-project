//renderUI.js

import { renderTasks } from "./renderTasks.js";
import { renderMenu } from "./renderAside.js";
import { renderHeader } from "./renderHeader.js";

export function renderUI(project) {
    renderTasks(project);
    renderMenu(project.id);
    renderHeader(project);
}