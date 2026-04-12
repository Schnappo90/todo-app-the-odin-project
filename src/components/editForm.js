/**
 * Factory to create the Task Edit Form.
 * @param {Array} projects - The list of projects from AppManager.getProjectLibrary()
 * @param {string} currentProjectId - The ID of the currently viewed project
 * @param {Object} task - The task object to edit
 */
export function createEditTaskForm(projects, currentProjectId = "inbox-01", task) {
  const container = document.createElement("div");
  container.classList.add("form-container");

  const form = document.createElement("form");
  form.id = "edit-todo-form";
  form.setAttribute("aria-labelledby", "form-title");
  form.dataset.taskid = task.id;
  form.dataset.projectid = task.projectID;

  const h2 = document.createElement("h2");
  h2.classList.add("form-title");
  h2.id = "form-title";
  h2.textContent = "Edit task";

  function createField(type, id, labelText, name, value = "", isRequired = false) {
    const group = document.createElement("div");
    group.classList.add("form-group");

    const label = document.createElement("label");
    label.setAttribute("for", id);
    label.textContent = labelText;

    let input;
    if (type === "textarea") {
      input = document.createElement("textarea");
      input.rows = 4;
      input.textContent = value;
    } else {
      input = document.createElement("input");
      input.type = type;
      input.value = value;
    }

    input.id = id;
    input.name = name;
    if (isRequired) {
      input.required = true;
      input.setAttribute("aria-required", "true");
    }

    group.append(label, input);
    return group;
  }

  // Project Selection Group
  const projectGroup = document.createElement("div");
  projectGroup.classList.add("form-group");

  const projectLabel = document.createElement("label");
  projectLabel.setAttribute("for", "project");
  projectLabel.textContent = "Project";

  const select = document.createElement("select");
  select.id = "project";
  select.name = "project";

  projects.forEach((proj) => {
    const option = document.createElement("option");
    option.value = proj.title;
    option.textContent = proj.title;
    option.dataset.id = proj.id;

    if (proj.id === currentProjectId) {
      option.selected = true;
      option.setAttribute("aria-selected", "true");
    } else {
      option.setAttribute("aria-selected", "false");
    }

    select.append(option);
  });

  projectGroup.append(projectLabel, select);

  // Priority Fieldset
  const fieldset = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = "Priority";
  fieldset.append(legend);

  const radioContainer = document.createElement("div");
  radioContainer.classList.add("radio-group");

  ["low", "medium", "high"].forEach((level) => {
    const wrapper = document.createElement("div");
    const rInput = document.createElement("input");
    rInput.type = "radio";
    rInput.id = `priority-${level}`;
    rInput.name = "priority";
    rInput.value = level;
    if (level === "low") rInput.required = true;
    if (level === task.priority) rInput.checked = true;

    const rLabel = document.createElement("label");
    rLabel.setAttribute("for", `priority-${level}`);
    rLabel.textContent = level.charAt(0).toUpperCase() + level.slice(1);

    wrapper.append(rInput, rLabel);
    radioContainer.append(wrapper);
  });
  fieldset.append(radioContainer);

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Save changes";

  form.append(
    h2,
    createField("text", "title", "Title", "title", task.title, true),
    createField("textarea", "description", "Description", "description", task.description),
    createField("textarea", "notes", "Notes", "notes", task.notes),
    projectGroup,
    createField("date", "due-date", "Due date", "dueDate", task.dueDate),
    fieldset,
    submitBtn
  );

  container.append(form);
  return container;
}