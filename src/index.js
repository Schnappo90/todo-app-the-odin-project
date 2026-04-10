import { css } from "./styles.css";
import { createProject } from "./models.js";
import { createTask } from "./models.js";
import { AppManager } from "./state.js";
import { aside } from "./components/aside.js";
import { renderTasks } from "./renderTasks.js";
import { createHeader } from "./components/header.js";
import { renderMenu } from "./renderAside.js";
import { renderUI } from "./renderUI.js";

const app = AppManager;
app.checkInboxObjectCreation();
const projects = app.getProjectLibrary();

let currentView;



//Header Element

const mainEl = document.querySelector("main");
const header = createHeader(projects[0], {
  onDelete: (id) => {
    app.deleteProjectfromLibrary(id)
    renderUI();
  } 
});
mainEl.prepend(header);

// Form Element

const form = document.getElementById("todo-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(form);

  const newTask = createTask(
    data.get("title"),
    data.get("description"),
    data.get("notes"),
    data.get("dueDate"),
    data.get("priority"),
  );

  app.addTaskToProject("inbox-01", newTask);
  
  form.reset();
  renderUI();
});

// Task Container

const mainDisplay = document.querySelector(".td-main");

mainDisplay.addEventListener("click", (e) => {
  const taskEl = e.target.closest(".td-task");
  if (!taskEl) return;

  // 1. DELETE
  const deleteBtn = e.target.closest(".delete-btn");
  if (deleteBtn) {
    const taskId = taskEl.dataset.taskid;
    const projectId = taskEl.dataset.projectid;

    app.deleteTask(taskId, projectId);

    taskEl.remove();
    return;
  }

  // 2. EDIT (placeholder)
  const editBtn = e.target.closest(".edit-btn");
  if (editBtn) {
    console.log("edit clicked");
    return;
  }

  // 3. CHECKBOX (ignore toggle)
  const checkbox = e.target.closest('input[type="checkbox"]');
  if (checkbox) {
    const status = checkbox.checked;
    const taskId = taskEl.dataset.taskid;
    const projectId = taskEl.dataset.projectid;
    app.changeCompletedStatus(taskId, projectId, status);
    return;
  }

  // 4. TOGGLE EXPAND
  const expandedDetail = taskEl.querySelector(".td-expanded-detail");
  expandedDetail.classList.toggle("hidden");
});

const pageContainer = document.querySelector(".container");
const menu = aside();
pageContainer.prepend(menu);

const projectForm = document.querySelector(".td-project-form");

projectForm.addEventListener("submit", (e) => {
  const projectName = document.getElementById("project-name");

  if (projectName.value === "") return;
  e.preventDefault();

  const newProject = createProject(projectName.value.trim());

  app.addProjectToLibrary(newProject);
  renderMenu();

  // ADD TOAST MESSAGE
});

// Menu

menu.addEventListener("click", (e) => {
  const button = e.target.closest("button");

  if (button) {
    const projectId = button.dataset.id;
    currentView = projectId;
    const targetProject = app.getProject(projectId);
    console.log(targetProject);
    renderUI(targetProject)
    // console.log(projectId);
    // console.log("current view: ", currentView);
  }
});

renderTasks();

