import { AppManager } from "../state.js";

const app = AppManager;

export function aside() {
  const projects = app.getProjectLibrary();

  const asideEl = document.createElement("aside");

  // ===== TOP SECTION =====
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

  projects.forEach((project, index) => {
    const li = document.createElement("li");

    const button = document.createElement("button");
    button.classList.add("td-project");

    if (index === 0) {
      button.classList.add("active");
      button.setAttribute("aria-current", "true");
      button.setAttribute("data-id", project.id);
    }

    button.dataset.id = project.id;

    // button.addEventListener("click", () => {
    //     let activeBtn = ul.querySelector('.td-project.active')
    //     if(activeBtn){
    //         activeBtn.classList.remove('active');
    //     }
    //     button.classList.add('active');
    // })

    const dot = document.createElement("div");
    dot.classList.add("td-project-dot");
    dot.style.background = "#378ADD";
    dot.setAttribute("aria-hidden", "true");

    const name = document.createElement("span");
    name.textContent = project.title;

    const count = document.createElement("span");
    count.classList.add("td-project-count");

    const taskCount = project.taskArray ? project.taskArray.length : 0;
    count.textContent = taskCount;
    count.setAttribute("aria-label", `${taskCount} tasks`);

    button.append(dot, name, count);
    li.append(button);
    ul.append(li);
  });

  top.append(logo, sectionLabel, ul);

  // ===== BOTTOM SECTION =====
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

const projectSection = document.querySelector('.td-project-menu');