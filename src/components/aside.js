/**
 * Sub-component: Creates only the list items (li > button)
 * Useful for surgical updates to the project menu.
 */
export function createProjectList(projects, activeId) {
  // Use a DocumentFragment for better performance when appending multiple items
  const fragment = document.createDocumentFragment();

  projects.forEach((project, index) => {
    const li = document.createElement("li");

    const button = document.createElement("button");
    button.classList.add("td-project");
    button.dataset.id = project.id;

    if (project.id === activeId) {
      button.classList.add("active");
      button.setAttribute("aria-current", "true");
    }

    // Build internal button structure
    const dot = document.createElement("div");
    dot.classList.add("td-project-dot");
    dot.style.background = "#378ADD"; // You could eventually pull this from the project object
    dot.setAttribute("aria-hidden", "true");

    const name = document.createElement("span");
    name.textContent = project.title;

    const count = document.createElement("span");
    count.classList.add("td-project-count");
    const taskCount = projectCount(project)

    function projectCount(project) {
      const count = project.taskArray.filter((task) => !task.isCompleted).length;
      if(count > 0){
        return count
      } else {
        return ""
      }
  
    }

    count.textContent = taskCount;
    count.setAttribute("aria-label", `${taskCount} tasks`);

    button.append(dot, name, count);
    li.append(button);
    fragment.append(li);
  });

  return fragment;
}

/**
 * Main Component: Creates the entire Sidebar shell.
 * Called once during initial page load.
 */
export function aside(projects) {
  const asideEl = document.createElement("aside");

  // ===== TOP SECTION (Logo, Label, List) =====
  const top = document.createElement("div");
  top.classList.add("td-sidebar-top");

  const logo = document.createElement("div");
  logo.classList.add("td-app-logo");
  logo.textContent = "Do.";

  const sectionLabel = document.createElement("div");
  sectionLabel.classList.add("td-section-label");
  sectionLabel.textContent = "Projects";

  const ul = document.createElement("ul");
  ul.classList.add("td-project-menu");

  // Initial population of the list
  if(!projects) {
    return console.log('cannot find retrieve projects')
  }
  ul.append(createProjectList(projects));

  top.append(logo, sectionLabel, ul);

  // ===== BOTTOM SECTION (Project Form) =====
  const bottom = document.createElement("div");
  bottom.classList.add("td-sidebar-bottom");

  const openFormBtn = document.createElement("button");
  openFormBtn.classList.add("td-open-project-form");
  openFormBtn.setAttribute("aria-label", "open new project form");
  openFormBtn.textContent = "+ New project";

  const form = document.createElement("form");
  form.classList.add("td-project-form");
  form.setAttribute("action", "#");

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Project name...";
  input.name = "project-name";
  input.id = "project-name";

  const submitBtn = document.createElement("button");
  submitBtn.classList.add("add-project-form-btn");
  submitBtn.textContent = "Add";
  submitBtn.type = "submit";

  form.append(input, submitBtn);
  bottom.append(openFormBtn, form);

  // ===== FINAL ASSEMBLY =====
  asideEl.append(top, bottom);

  return asideEl;
}