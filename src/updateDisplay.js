import { AppManager } from "./state.js";
import { createTaskElement } from "./renderTask.js";

const app = AppManager;
const projects = app.getProjectLibrary();

export function updateDisplay() {
  const mainDisplay = document.querySelector(".td-main");
  mainDisplay.innerHTML = "";

  projects.forEach((project) => {
  project.taskArray.forEach((task) => {
    const taskEl = createTaskElement(task, task.id, task.projectID);
    mainDisplay.append(taskEl);
  });
});
}
