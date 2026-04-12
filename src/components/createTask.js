//createTask.js
import { differenceInCalendarDays } from "date-fns";
import { formatDate, formatDateFormal } from "../utils/dateHelpers.js";

// format(new Date(2014, 1, 11), "dd/MM/yyyy");
//=> '02/11/2014'
//
export function createTaskElement(task, taskID, projectID) {
  const formattedDate = formatDate(task.dueDate);
  const daysUntilDue = differenceInCalendarDays(new Date(task.dueDate), new Date());

  const taskEl = document.createElement("li");
  taskEl.classList.add("td-task", "expanded");
  taskEl.dataset.taskid = taskID;
  taskEl.dataset.projectid = projectID;

  if (!task.isCompleted && daysUntilDue < 0) taskEl.classList.add("urgent")

  // Checkbox
  const checkboxWrapper = document.createElement("div");
  checkboxWrapper.classList.add("td-checkbox");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.name = "task-complete";
  checkbox.id = `task-complete-${taskID}`;
  checkbox.checked = task.isCompleted;
  checkbox.checked = !!task.isCompleted;
  checkbox.defaultChecked = !!task.isCompleted;

  const label = document.createElement("label");
  label.setAttribute("for", `task-complete-${taskID}`);
  label.setAttribute("aria-label", "task complete");
  label.classList.add("custom-checkbox");
  label.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <title>check-bold</title>
                                <path d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z" />
                            </svg>`;

  checkboxWrapper.append(checkbox, label);
  // Task body
  const taskBody = document.createElement("div");
  taskBody.classList.add("td-task-body");

  // Title
  const title = document.createElement("div");
  title.classList.add("td-task-title");
  title.textContent = task.title;

  // Description
  const desc = document.createElement("div");
  desc.classList.add("td-task-desc");
  desc.textContent = task.description;

  // Meta
  const meta = document.createElement("div");
  meta.classList.add("td-task-meta");

  if (task.dueDate) {
  const due = document.createElement("span");
  due.classList.add("td-due");
  if (!task.isCompleted && daysUntilDue === 0) due.classList.add("today");
  if (!task.isCompleted && daysUntilDue < 0) due.classList.add("urgent");
  if (!task.isCompleted && daysUntilDue < 0) {
    due.textContent = Math.abs(daysUntilDue) === 1
      ? `Due ${formattedDate}`
      : `Due ${formattedDate} (${Math.abs(daysUntilDue)} days overdue)`;
  } else {
    due.textContent = `Due ${formattedDate}`;
  }
  meta.append(due);
}
  const priority = document.createElement("span");
  if (task.priority === "medium") {
    priority.classList.add("td-priority", "td-p-med");
  } else {
    priority.classList.add("td-priority", `td-p-${task.priority}`);
  }
  priority.textContent = task.priority;

  meta.append(priority);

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
    createDetailRow("Due date", formatDateFormal(task.dueDate)),
    createDetailRow("Priority", task.priority[0].toUpperCase() + task.priority.slice(1))
  );
  if(task.notes){
    expandedDetail.append(createDetailRow("Notes", task.notes, "td-notes"))
  }

  // Assemble body
  taskBody.append(title, desc, meta, expandedDetail);

  // Actions
  const actions = document.createElement("div");
  actions.classList.add("td-task-actions");

  const editBtn = document.createElement("button");
  editBtn.classList.add("td-action-btn", "edit-btn");
  editBtn.textContent = "✎";

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("td-action-btn", "delete-btn");
  deleteBtn.textContent = "✕";

  actions.append(editBtn, deleteBtn);

  // Final assembly
  taskEl.append(checkboxWrapper, taskBody, actions);

  return taskEl;
}
