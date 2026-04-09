import { createProject } from "./models.js";
import { createTask } from "./models.js";
import { AppManager } from "./state.js";
import { css } from "./styles.css";
import { aside } from "./components/aside.js";
import { createTaskElement } from "./renderTask.js";
import { updateDisplay } from "./updateDisplay.js";
import { createHeader } from "./components/header.js";

const app = AppManager;
app.checkInboxObjectCreation();
const projects = app.getProjectLibrary();

//Header Element

const mainEl = document.querySelector('main');
const header = createHeader(projects[0]);
mainEl.prepend(header);

const headerFilterButtons = document.querySelector('.td-tabs');
const filterBtns = headerFilterButtons.querySelectorAll('button');

filterBtns.forEach(button => 
    button.addEventListener('click', () => {
        let activeButton = document.querySelector('.td-tab.active');
        if (activeButton) {
            activeButton.classList.remove('active')
        }
        button.classList.add('active');
})
)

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

  updateDisplay();
  renderMenu();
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
    const status = checkbox.checked
    const taskId = taskEl.dataset.taskid;
    const projectId = taskEl.dataset.projectid;
    app.changeCompletedStatus(taskId, projectId, status)
    return;
  }
    

  // 4. TOGGLE EXPAND
  const expandedDetail = taskEl.querySelector(".td-expanded-detail");
  expandedDetail.classList.toggle("hidden");
})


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

const buttons = menu.querySelectorAll('button');

buttons.forEach(button => 
    button.addEventListener('click', () => {
        let activeButton = document.querySelector('button.active');
        if (activeButton) {
            activeButton.classList.remove('active')
        }
        button.classList.add('active');
})
)

  function renderMenu() {
    const appContainer = document.querySelector(".container");
    const oldMenu = document.querySelector("aside");

    const newMenu = aside();

    if (oldMenu) {
      appContainer.replaceChild(newMenu, oldMenu);
    } else {
      appContainer.prepend(newMenu);
    }
  }

updateDisplay();

