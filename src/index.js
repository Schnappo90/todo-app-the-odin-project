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

const saveView = (project) => {
  localStorage.setItem("lastSelectedView", JSON.stringify(project));
}

const fetchSavedView = () => {
  const view = localStorage.getItem("lastSelectedView");
  if(!view) return null;

  try {
    return JSON.parse(view);
  } catch (error) {
      return null;
  }
}
let lastTabSelected;

const savedView = fetchSavedView();
let currentView = savedView 
  ? app.getProject(savedView.id)  // get live data using the saved ID
  : app.getProject("inbox-01");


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
  const formEl = createTaskForm(app.getProjectLibrary(), currentView.id);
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

// const form = document.querySelector(".container");


document.addEventListener("submit", (e) => {
  if (e.target.id === "todo-form") {
    e.preventDefault();
    const form = e.target;
    
    const projectSelect = form.querySelector("#project");
    const selectedOption = projectSelect.options[projectSelect.selectedIndex];
    const targetProjectId = selectedOption.dataset.id;

    const data = new FormData(form);

    const newTask = createTask(
      data.get("title"),
      data.get("description"),
      data.get("notes"),
      data.get("dueDate"),
      data.get("priority")
    );

    app.addTaskToProject(targetProjectId, newTask);

    form.reset();
    renderUI(app.getProject(targetProjectId)); // Re-render the project the task was added to
    onFormSubmit(); // Close the modal
  }
});


// ======== Task Container ========

// Checkbox event listener
document.addEventListener("click", (e) => {
  
  // 1. Handle Checkboxes
  const checkbox = e.target.closest('input[type="checkbox"]');
  if (checkbox) {
    const taskEl = checkbox.closest(".td-task");
    if (taskEl) {
      const { taskid, projectid } = taskEl.dataset;
      console.log(app.getProject(projectid));
      app.changeCompletedStatus(taskid, projectid, checkbox.checked);
      // Optional: If you want immediate visual feedback without a full UI refresh:
      renderUI(app.getProject(projectid)); 
    }
    return;
  }

  // 2. Handle Task Container clicks (Delete, Expand)
  const taskEl = e.target.closest(".td-task");
  if (!taskEl) return;

  // DELETE
  const deleteBtn = e.target.closest(".delete-btn");
  if (deleteBtn) {
    app.deleteTask(taskEl.dataset.taskid, taskEl.dataset.projectid);
    taskEl.remove();
    return;
  }

  // EDIT
  if (e.target.closest(".edit-btn")) {
    console.log("edit clicked");
    return;
  }

  // TOGGLE EXPAND (only if not clicking a button/checkbox)
  const expandedDetail = taskEl.querySelector(".td-expanded-detail");
  if (expandedDetail && !e.target.closest("button") && !e.target.closest("input")) {
    expandedDetail.classList.toggle("hidden");
  }
});
// ========= MENU =========

const menu = renderMenu(currentView.id);

const projectForm = document.querySelector(".td-project-form");

projectForm.addEventListener("submit", (e) => {
  const projectName = document.getElementById("project-name");

  if (projectName.value === "") return;
  e.preventDefault();

  const newProject = createProject(projectName.value.trim());

  app.addProjectToLibrary(newProject);

  currentView = app.getProject(newProject.id);
  saveView(currentView);

  projectForm.reset();

  renderMenu(newProject.id);
  renderUI(currentView);
  // ADD TOAST MESSAGE
});

// Menu

const container = document.querySelector(".container");

container.addEventListener("click", (e) => {
  const button = e.target.closest("aside .td-project");

  if (button) {
    currentView = app.getProject(button.dataset.id);
    saveView(currentView)
    renderHeader(currentView);
    renderTasks(currentView);
  }
});
