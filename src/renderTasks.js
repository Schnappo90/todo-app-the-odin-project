import { AppManager } from "./state.js";
import { createTaskElement } from "./components/createTask.js";

const app = AppManager;
const projects = app.getProjectLibrary();

export function renderTasks(project) {
  const mainDisplay = document.querySelector(".td-main");
  mainDisplay.innerHTML = "";

  if(project.taskArray.length === 0) {
    const emptyEl = "No tasks to display"
    mainDisplay.append(emptyEl);
    return
  }

  project.taskArray.forEach((task) => {
    const taskEl = createTaskElement(task, task.id, task.projectID);
    mainDisplay.append(taskEl);
  });

}
