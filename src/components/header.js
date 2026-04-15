//header.js

export function createHeader(project, { onDelete, onClick }) {
  const headerEl = document.createElement("header");
  headerEl.classList.add("td-main-header");
  headerEl.dataset.id = project.id;

  // ===== CONTAINER =====
  const container = document.createElement("div");
  container.classList.add("td-main-container");

  // Title
const titleContainer = document.createElement("div");
titleContainer.classList.add('td-main-title-container');
titleContainer.classList.add('hidden');

const projectEditForm = document.createElement('form');
projectEditForm.classList.add('.td-project-edit-form');
projectEditForm.dataset.id = project.id;

const textInput = document.createElement('input');
textInput.type = "text";
textInput.value = project.title;
textInput.name = "name";
textInput.id = "name";

projectEditForm.append(textInput);
titleContainer.append(projectEditForm);

  const title = document.createElement("h1");
  title.classList.add("td-main-title");
  title.textContent = project.title;

  titleContainer.append(title);
  // Meta (tasks + completed)
  if(project.taskArray.length > 0){
    
  }
  const meta = document.createElement("div");
  meta.classList.add("td-main-meta");

  const totalTasks = project.taskArray ? project.taskArray.length : 0;
  const completedTasks = project.taskArray
    ? project.taskArray.filter((task) => task.isCompleted).length
    : 0;

  if(totalTasks === 0 && completedTasks === 0) {
    meta.textContent = "‎";
  } else if(totalTasks === 1) {
    meta.textContent = `${totalTasks} task · ${completedTasks} completed`;
  } else {
    meta.textContent = `${totalTasks} tasks · ${completedTasks} completed`;
  }

  // ===== TABS =====
  const tabs = document.createElement("ul");
  tabs.classList.add("td-tabs");

  function createTab(label, ariaLabel, type, isActive = false) {
    const li = document.createElement("li");

    const button = document.createElement("button");
    button.classList.add("td-tab");
    button.classList.add(type);
    button.textContent = label;
    button.setAttribute("aria-label", ariaLabel);

    if (isActive) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      const allTabs = tabs.querySelectorAll(".td-tab");

      allTabs.forEach((tab) => tab.classList.remove("active"));
      button.classList.add("active");
    });

    li.append(button);
    return li;
  }

  tabs.append(
    createTab("All", "filter show all", "all-filter", true),
    createTab("Active", "filter show active", "active-filter"),
    createTab("Completed", "filter completed", "completed-filter"),
  );

  // Assemble container
  container.append(titleContainer, meta, tabs);

  // ===== Add Task BUTTON =====
  const actionBtnGroup = document.createElement("div");
  actionBtnGroup.classList.add("td-project-action-btn-group");

  const addTaskBtn = document.createElement("button");
  addTaskBtn.classList.add("td-project-add-task-btn", "td-project-btn");
  addTaskBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>plus</title><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg> Add Task`;

  // ===== DELETE BUTTON =====
  if (project.id !== "inbox-01") {
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("td-project-delete-btn", "td-project-btn");
    deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>delete</title><path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" /></svg> Delete`;

    deleteBtn.addEventListener("click", () => {
      onClick(project, onDelete);
      // onDelete(project.id);
    });
    actionBtnGroup.append(deleteBtn);
  }

  actionBtnGroup.prepend(addTaskBtn);
  container.append(title, meta, tabs);
  headerEl.append(container, actionBtnGroup);

  return headerEl; // Return the fully built element
}
