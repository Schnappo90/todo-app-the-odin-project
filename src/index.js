import { css } from "./styles.css";
import { createProject } from "./models.js";
import { createTask } from "./models.js";
import { AppManager } from "./state.js";
import { aside } from "./components/aside.js";
import { renderTasks } from "./renderTasks.js";
import { createHeader } from "./components/header.js";
import { renderMenu } from "./renderAside.js";
import { renderHeader } from "./renderHeader.js";
import { renderUI } from "./renderUI.js";

const app = AppManager;
app.checkInboxObjectCreation();
const projects = app.getProjectLibrary();

let currentView = app.getProject("inbox-01");

// ======== Initialise Header Element ========

const mainEl = document.querySelector("main");
const header = createHeader(currentView, {
  onDelete: (id) => {
    app.deleteProjectfromLibrary(id);
    renderUI(id);
  },
});
mainEl.prepend(header);

// ======== Initialise Tasks Element ========

renderTasks(currentView);


// ======== Form Element ========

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

  app.addTaskToProject(currentView.id, newTask);

  form.reset();
  renderUI(currentView);
});

// ======== Task Container ========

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

// ========= MENU =========

const menu = renderMenu();

const projectForm = document.querySelector(".td-project-form");

projectForm.addEventListener("submit", (e) => {
  const projectName = document.getElementById("project-name");

  if (projectName.value === "") return;
  e.preventDefault();

  const newProject = createProject(projectName.value.trim());

  app.addProjectToLibrary(newProject);
  currentView = app.getProject(newProject.id);
  projectForm.reset();
  renderMenu(newProject.id);

  // ADD TOAST MESSAGE
});

// Menu

const container = document.querySelector(".container");

container.addEventListener("click", (e) => {
  const button = e.target.closest("aside .td-project");

  if (button) {
    currentView = app.getProject(button.dataset.id);
    renderHeader(currentView);
    renderTasks(currentView);
  }
});