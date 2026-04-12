export function deleteModal(projectID) {
  const deleteModal = document.createElement("div");
  deleteModal.classList.add("delete-modal");
  deleteModal.dataset.id = projectID;

  const body = document.createElement("div");
  body.classList.add("delete-body");

  const messageGroup = document.createElement('div');
  messageGroup.classList.add('msg-group')
  messageGroup.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>alert-circle-outline</title><path d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" /></svg>`

  const message = document.createElement("span");
  message.textContent = "Are you sure you want to delete this project? All tasks within this project will be permanently deleted.";

  messageGroup.append(message);

  const buttonGroup = document.createElement("div");
  buttonGroup.classList.add("delete-btn-group");

  const cancelButton = document.createElement("button");
  cancelButton.innerText = "Cancel";
  cancelButton.classList.add("cancel-btn");

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Confirm";
  deleteButton.classList.add("delete-btn");

  body.append(messageGroup, buttonGroup);
  buttonGroup.append(deleteButton, cancelButton);
  deleteModal.append(body);

  return deleteModal;
}
