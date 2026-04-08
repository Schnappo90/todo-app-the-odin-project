import { createProject } from "./models.js";
import { createTask } from "./models.js";
import { AppManager } from "./state.js";
import { css } from "./styles.css";
import { aside } from "./components/aside.js";

const app = AppManager;

app.checkInboxObjectCreation();

console.log(app.getProjectLibrary());
const projects = app.getProjectLibrary();

// const inboxProject = createProject("Inbox", "inbox-01");

// console.log(inboxProject)
const testProject02 = createProject("Test Project O2", "inbox-02");

// app.addProjectToLibrary(testProject02);

// const testTask = createTask(
//   "task item",
//   "task description",
//   "dueDate",
//   "priority",
// );

// addTaskToProject("inbox-01", testTask);

// deleteProjectfromLibrary('inbox-01')

// deleteTask("01", "inbox-01");

// console.log('After deletion: ', projectLibrary)

// console.log(getTask("01", "inbox-01"));

//EDIT OBJECT: take user input, put it in an object like below

// const updateTask = () => {}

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

  const display = document.querySelector(".display");
  const projectLibrary = app.getProjectLibrary();

  display.innerHTML = "";
});

/////////////////////////////////////////////////////

// const display = document.querySelector('.display');
// const projectLibrary = app.getProjectLibrary();

// display.innerHTML = "";

// const projectUL = document.createElement('ul');
// projectLibrary.forEach(project => {

//   const liEl = document.createElement('li');
//   liEl.textContent = project.title;
//   liEl.dataset.id = project.id;

//   const taskUL = document.createElement('ul');

//   project.taskArray.forEach(task => {
//     const taskLI = document.createElement('li');
//     taskLI.textContent = task.title;
//     taskUL.append(taskLI)

//   })

// liEl.append(taskUL);
//   projectUL.append(liEl)
//   display.append(projectUL)
// })

// display.addEventListener('click', (e) => {

//   const proj = e.target.closest("li").dataset.id;
// })

// =========== create task display module ==========

function createTaskElement(task, taskID, projectID) {
  // Outer container
  const taskEl = document.createElement("div");
  taskEl.classList.add("td-task", "expanded");
  taskEl.dataset.taskid = taskID;
  taskEl.dataset.projectid = projectID;

  // Checkbox
  const checkboxWrapper = document.createElement("div");
  checkboxWrapper.classList.add("td-checkbox");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.name = "task-complete";
  checkbox.id = "ask-complete";

  checkboxWrapper.append(checkbox);

  // Task body
  const taskBody = document.createElement("div");
  taskBody.classList.add("td-task-body");

  // Title
  const title = document.createElement("div");
  title.classList.add("td-task-title");
  title.textContent = task.title;

  // Description
  const desc = document.createElement("div");
  desc.classList.add("td-task-desc", "hidden");
  desc.textContent = task.description;

  // Meta
  const meta = document.createElement("div");
  meta.classList.add("td-task-meta");

  const due = document.createElement("span");
  due.classList.add("td-due", "overdue");
  due.textContent = `Due ${task.dueDate}`;

  const priority = document.createElement("span");
  priority.classList.add("td-priority", `td-p-${task.priority}`);
  priority.textContent = task.priority;

  meta.append(due, priority);

  // Expanded detail
  const expandedDetail = document.createElement("div");
  expandedDetail.classList.add("td-expanded-detail", "hidden");

  // Helper to create detail rows
  function createDetailRow(labelText, valueText, extraClass = "") {
    const row = document.createElement("div");
    row.classList.add("td-detail-row");
    if (extraClass) row.classList.add(extraClass);

    const label = document.createElement("span");
    label.classList.add("td-detail-label");
    label.textContent = labelText;

    const value = document.createElement("span");
    value.classList.add("td-detail-val");
    value.textContent = valueText;

    row.append(label, value);
    return row;
  }

  expandedDetail.append(
    createDetailRow("Due date", task.dueDate),
    createDetailRow("Priority", task.priority),
    createDetailRow("Notes", task.notes, "td-notes"),
  );

  // Assemble body
  taskBody.append(title, desc, meta, expandedDetail);

  // Actions
  const actions = document.createElement("div");
  actions.classList.add("td-task-actions");

  const editBtn = document.createElement("div");
  editBtn.classList.add("td-action-btn", "edit-btn");
  editBtn.textContent = "✎";

  const deleteBtn = document.createElement("div");
  deleteBtn.classList.add("td-action-btn", "delete-btn");
  deleteBtn.textContent = "✕";

  actions.append(editBtn, deleteBtn);

  // Final assembly
  taskEl.append(checkboxWrapper, taskBody, actions);

  return taskEl;
}
const mainDisplay = document.querySelector(".td-main");

projects.forEach((project) => {
  project.taskArray.forEach((task) => {
    const taskEl = createTaskElement(task, task.id, task.projectID);
    mainDisplay.append(taskEl);
  });
});

mainDisplay.addEventListener("click", (e) => {
  const targetEl = e.target.closest(".td-task");
  if (!targetEl) return;
  const button = e.target.closest("button");
  const checkbox = targetEl.querySelector("#task-complete");

  if (
    e.target === checkbox ||
    e.target.parentElement.classList[0] === "td-task-actions"
  )
    return;
  const expandedDetail = targetEl.querySelector(".td-expanded-detail");

  expandedDetail.classList.toggle("hidden");

  if (e.target.classList.contains("delete-btn")) {
    console.log("delete clicked");
  }
});

const pageContainer = document.querySelector(".container");
const menu = aside();

pageContainer.prepend(menu)

const projectForm = document.querySelector(".td-project-form");

projectForm.addEventListener("submit", (e) => {
  const projectName = document.getElementById('project-name');

  if(projectName.value === "") return;
  e.preventDefault();

  const newProject = createProject(projectName.value.trim());

  app.addProjectToLibrary(newProject);

  const projectLibrary = app.getProjectLibrary();

  // ADD TOAST MESSAGE

});
