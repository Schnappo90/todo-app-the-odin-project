export function createHeader(project, { onDelete }) {

  const headerEl = document.createElement("header");
  headerEl.classList.add("td-main-header");
  
    // ===== CONTAINER =====
  const container = document.createElement("div");
  container.classList.add("td-main-container");

  // Title
  const title = document.createElement("h1");
  title.classList.add("td-main-title");
  title.textContent = project.title;

  // Meta (tasks + completed)
  const meta = document.createElement("div");
  meta.classList.add("td-main-meta");

  const totalTasks = project.taskArray ? project.taskArray.length : 0;
  const completedTasks = project.taskArray
    ? project.taskArray.filter((task) => task.isCompleted).length
    : 0;

  meta.textContent = `${totalTasks} tasks · ${completedTasks} completed`;

  // ===== TABS =====
  const tabs = document.createElement("ul");
  tabs.classList.add("td-tabs");

  function createTab(label, ariaLabel, type, isActive = false) {
    const li = document.createElement("li");

    const button = document.createElement("button");
    button.classList.add("td-tab");
    button.classList.add(type)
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
  container.append(title, meta, tabs);

  // ===== Add Task BUTTON =====
  const addTaskBtn = document.createElement("button");
  addTaskBtn.classList.add("td-project-add-task-btn");
  addTaskBtn.textContent = "Add Task";

  addTaskBtn.addEventListener("click", () => {
    // onDelete(project.id);
  });
  // ===== DELETE BUTTON =====
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("td-project-delete-btn");
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", () => {
    onDelete(project.id);
  });

  container.append(title, meta, tabs);
  headerEl.append(container, addTaskBtn, deleteBtn);

  return headerEl; // Return the fully built element
}