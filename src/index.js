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
import { showToast } from "./components/toast.js";
import { createEditTaskForm } from "./components/editForm.js";
import { deleteModal } from "./components/deleteModal.js";
import { saveView } from "./UiView.js";
import { fetchSavedView } from "./UiView.js";
import { saveFilter } from "./UiView.js";
import { fetchFilteredView } from "./UiView.js";

const app = AppManager;
app.checkInboxObjectCreation();

const savedView = fetchSavedView();
let currentView = savedView
  ? app.getProject(savedView.id) // get live data using the saved ID
  : app.getProject("inbox-01");

// ======== Initialise Header Element ========

const mainEl = document.querySelector("main");
const header = createHeader(currentView, {
  onDelete: (id) => {
    app.deleteProjectfromLibrary(id);
    const library = app.getProjectLibrary();
    currentView = library[0];
    renderUI(currentView);
    saveView(currentView);
    showToast("Task deleted");
  },
  onClick: (project, deleteFunction) => {
    const container = document.querySelector(".container");
    const deleteOverlay = document.querySelector(".delete-overlay");
    const modal = deleteModal(project);
    container.append(modal);
    deleteOverlay.classList.add("active");

    function handleClick(e) {
      //handle the click on the delete modal.
      if (
        e.target.closest(".cancel-btn") ||
        e.target.closest(".delete-overlay")
      ) {
        if (modal) {
          modal.remove();
          deleteOverlay.classList.remove("active");
          document.removeEventListener("click", handleClick);
        }
      }
      if (e.target.closest(".delete-btn")) {
        modal.remove();
        deleteOverlay.classList.remove("active");
        deleteFunction(project.id);
        document.removeEventListener("click", handleClick);
      }
    }

    document.addEventListener("click", handleClick);
  },
});

mainEl.prepend(header);

mainEl.addEventListener("click", (e) => {
  const filterActive = e.target.closest(".active-filter");
  if (filterActive) {
    const filteredData = filterActiveTasks(currentView);
    renderTasks(filteredData);
    saveFilter("active");
  }

  const filterCompleted = e.target.closest(".completed-filter");
  if (filterCompleted) {
    const filteredData = filterCompletedTasksV2(currentView);
    renderTasks(filteredData);
    saveFilter("completed");
  }

  const filterAll = e.target.closest(".all-filter");
  if (filterAll) {
    renderTasks(currentView);
    saveFilter("all");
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
    formEl.remove();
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

// ======== Initialise Tasks Element ========

renderTasks(currentView);
const savedFilter = fetchFilteredView();

if (savedFilter === "active") {
  renderTasks(filterActiveTasks(currentView));
  document.querySelector(".active-filter")?.classList.add("active");
  document.querySelector(".all-filter")?.classList.remove("active");
} else if (savedFilter === "completed") {
  renderTasks(filterCompletedTasksV2(currentView));
  document.querySelector(".completed-filter")?.classList.add("active");
  document.querySelector(".all-filter")?.classList.remove("active");
} else {
  renderTasks(currentView);
}
// ======== Form Element ========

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
      data.get("priority"),
    );

    app.addTaskToProject(targetProjectId, newTask);

    form.reset();
    form.remove();
    renderUI(app.getProject(targetProjectId)); // Re-render the project the task was added to
    onFormSubmit(); // Close the modal
    showToast("Task added");
  }

  if (e.target.id === "edit-todo-form") {
    e.preventDefault();
    const form = e.target;
    const formContainer = document.querySelector(".form-container");
    const projectSelect = document.getElementById("project");
    const selectedOption = projectSelect.options[projectSelect.selectedIndex];
    const selectedProjectId = selectedOption.dataset.id;

    const projectId = e.target.dataset.projectid;
    const taskId = e.target.dataset.taskid;

    const data = new FormData(form);

    const newObj = {
      title: data.get("title"),
      description: data.get("description"),
      notes: data.get("notes"),
      dueDate: data.get("dueDate"),
      priority: data.get("priority"),
    };

    console.log("project choice: ", selectedOption);
    console.log("project choice: ", selectedProjectId);

    app.editTask(projectId, taskId, newObj);
    if (selectedProjectId !== projectId) {
      app.transferTask(projectId, taskId, selectedProjectId);
    }
    renderUI(app.getProject(projectId)); // Re-render the project the task was added to
    onFormSubmit();
    form.remove(); // Close the modal
    formContainer.remove();
    showToast("Task updated");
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
      
      setTimeout(() => {
              renderUI(app.getProject(projectid));

      const savedFilter = fetchFilteredView();

      if (savedFilter === "active") {
        renderTasks(filterActiveTasks(currentView));
        document.querySelector(".active-filter")?.classList.add("active");
        document.querySelector(".all-filter")?.classList.remove("active");
      } else if (savedFilter === "completed") {
        renderTasks(filterCompletedTasksV2(currentView));
        document.querySelector(".completed-filter")?.classList.add("active");
        document.querySelector(".all-filter")?.classList.remove("active");
      } else {
        renderTasks(currentView);
      }
      }, 250);

    }
    return;
  }

  // ==== H1 - EDIT TITLE ======

  const h1 = e.target.closest(".td-main-title");
  if(h1) {
    const container = document.querySelector('.td-main-title-container');
    const projID = h1.closest('.td-main-header').dataset.id;
    if(projID === 'inbox-01') return;

    enableInlineEdit(container, projID, AppManager.editProject);
  }

  // ======DELETE PROJECT BUTTON======

  const projectDelete = e.target.closest(".td-project-delete-btn");
  if (projectDelete) {
  }

  //===== Add Project Button =====
  const addProjectBtn = e.target.closest(".td-open-project-form");
  if (addProjectBtn) {
    const form = document.querySelector(".td-project-form");
    const input = document.querySelector("#project-name");
    form.classList.toggle("hidden");
    input.focus();
    if (form.classList.contains("hidden")) {
      addProjectBtn.textContent = "+ New project";
      addProjectBtn.classList.remove("close");
    } else {
      addProjectBtn.textContent = "- Close";
      addProjectBtn.classList.add("close");
    }
  }

  // 2. Handle Task Container clicks (Delete, Expand)
  const taskEl = e.target.closest(".td-task");
  if (!taskEl) return;

  // DELETE
  const deleteBtn = e.target.closest(".delete-btn");
  if (deleteBtn) {
    app.deleteTask(taskEl.dataset.taskid, taskEl.dataset.projectid);
    taskEl.remove();
    renderUI(currentView)
    return;
  }

  // EDIT
  if (e.target.closest(".edit-btn")) {
    const projectID = e.target.closest(".td-task").dataset.projectid;
    const taskID = e.target.closest(".td-task").dataset.taskid;
    const overlay = document.querySelector(".overlay");
    const appContainer = document.querySelector(".container");

    const existingForm = document.querySelector(".form-container");
    if (existingForm) {
      existingForm.remove();
    }

    const editForm = createEditTaskForm(
      app.getProjectLibrary(),
      projectID,
      app.getTask(taskID, projectID),
    );
    editForm.classList.add("active");
    overlay.classList.add("active");
    appContainer.append(editForm);

    return;
  }

  const overlayActive = document.querySelector(".overlay");
  overlayActive.addEventListener("click", () => {
    const formEl = document.querySelector(".form-container.active");
    if (formEl) {
      formEl.classList.remove("active");
      formEl.remove();
    }
    overlayActive.classList.remove("active");
  });

  // TOGGLE EXPAND (only if not clicking a button/checkbox)
  const expandedDetail = taskEl.querySelector(".td-expanded-detail");
  if (
    expandedDetail &&
    !e.target.closest("button") &&
    !e.target.closest("input") &&
    !e.target.closest(".td-checkbox")
  ) {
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
  showToast("Project added");
});

// Menu

const container = document.querySelector(".container");

container.addEventListener("click", (e) => {
  const button = e.target.closest("aside .td-project");

  if (button) {
    currentView = app.getProject(button.dataset.id);
    saveView(currentView);
    renderHeader(currentView);
    renderTasks(currentView);
  }
});


function enableInlineEdit(wrapper, projectID, editTitleFunc) {
  const title = document.querySelector('.td-main-title');
  const input = wrapper.querySelector('#name');

  title.classList.add('hidden');
  wrapper.classList.remove('hidden');
  input.focus();

  function commit() {
    const newValue = input.value.trim() || title.textContent; // fallback if empty
    title.textContent = newValue;
    input.value = newValue;
    wrapper.classList.add('hidden');
    title.classList.remove('hidden');
    editTitleFunc(projectID, newValue);
    renderMenu(currentView.id); 
  }

  input.addEventListener('blur', commit, { once: true });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') input.blur(); // triggers blur → commit
    if (e.key === 'Escape') {
      input.value = title.textContent; // discard changes
      input.blur();
    }
  }, { once: true });
}