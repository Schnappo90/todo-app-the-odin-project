export function deleteModal(projectID) {
  const deleteModal = document.createElement("div");
  deleteModal.classList.add("delete-modal");
  deleteModal.dataset.id = projectID;

  const body = document.createElement("div");
  body.classList.add("delete-body");

  const message = document.createElement("span");
  message.textContent = "Are you sure you want to delete this project?";

  const buttonGroup = document.createElement("div");
  buttonGroup.classList.add("delete-btn-group");

  const cancelButton = document.createElement("button");
  cancelButton.innerText = "Cancel";
  cancelButton.classList.add("cancel-btn");

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Confirm";
  deleteButton.classList.add("delete-btn");

  body.append(message, buttonGroup);
  buttonGroup.append(deleteButton, cancelButton);
  deleteModal.append(body);

  return deleteModal;
}
