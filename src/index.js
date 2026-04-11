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
import { filterCompletedTasksV2 } from "./taskFilters.js";
import { filterActiveTasks } from "./taskFilters.js";
import { createTaskForm } from "./components/form.js";

const app = AppManager;
app.checkInboxObjectCreation();
const projects = app.getProjectLibrary();

let currentView = app.getProject("inbox-01");

const saveView = (project) => {
  localStorage.setItem("currentView", JSON.stringify(project));
}

const loadView = () => {
  const view = localStorage.getItem("currentView");
  if(!view) return [];

  try {
    return JSON.parse(view);
  } catch (error) {
    console.log("Cannot retrieve view", error.message);
    return [];
  }
}

let lastTabSelected;

// ======== Initialise Header Element ========

const mainEl = document.querySelector("main");
const header = createHeader(currentView, {
  onDelete: (id) => {
    app.deleteProjectfromLibrary(id);
    renderUI(id);
  },
});

mainEl.prepend(header);

mainEl.addEventListener("click", (e) => {
  const filterAll = e.target.closest(".all-filter");
  if (filterAll) {
    console.log(currentView.taskArray);
    renderTasks(currentView);
    lastTabSelected = "all-filter";
  }

  const filterActive = e.target.closest(".active-filter");
  if (filterActive) {
    const filteredData = filterActiveTasks(currentView);
    renderTasks(filteredData);
    lastTabSelected = "active-filter";
  }

  const filterCompleted = e.target.closest(".completed-filter");
  if (filterCompleted) {
    const filteredData = filterCompletedTasksV2(currentView);
    renderTasks(filteredData);
    lastTabSelected = "completed-filter";
  }

  const openTaskForm = e.target.closest(".td-project-add-task-btn");
  const overlay = document.querySelector(".overlay");
  const formEl = createTaskForm(projects, currentView.id);
  if (openTaskForm) {
    const appContainer = document.querySelector(".container");
    appContainer.append(formEl);
    formEl.classList.add("active");
    overlay.classList.add("active");
  }

  const overlayActive = document.querySelector(".overlay");
  overlayActive.addEventListener("click", () => {
    formEl.classList.remove("active");
    overlay.classList.remove("active");
  });
});

function onFormSubmit() {
  const overlay = document.querySelector(".overlay.active");
  const activeFormContainer = document.querySelector(".form-container.active");

  if (activeFormContainer) {
    activeFormContainer.classList.remove("active");
  }
  if (overlay) {
    overlay.classList.remove("active");
  }
}

//add click listener on BG for closing the form

// ======== Initialise Tasks Element ========

renderTasks(currentView);

// ======== Form Element ========

const form = document.getElementById("todo-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const projectSelect = form.querySelector("#project");
    const selectedOption = projectSelect.options[projectSelect.selectedIndex];
    const targetProjectId = selectedOption.dataset.id;

    const data = new FormData(form);

    const newTask = createTask(
      data.get("title"),
      data.get("description"),
      data.get("notes"),
      data.get("dueDate"),
      data.get("priority"),
    );

    console.log(data.get("project"));
    console.log(data.get("project"));

    app.addTaskToProject(targetProjectId, newTask);

    form.reset();
    renderUI(currentView);
    onFormSubmit();
  });
}

// ======== Task Container ========

// Checkbox event listener
const mainDisplay = document.querySelector(".td-main");
mainDisplay.addEventListener("change", (e) => {
  const checkbox = e.target.closest('input[type="checkbox"]');
  console.log(checkbox);
  renderUI(currentView);
});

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
