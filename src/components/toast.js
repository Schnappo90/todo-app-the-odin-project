export function createToastElement(msg) {
    const toastContainer = document.createElement('div');
    const messageDisplay = document.createElement('span');
    const closeBtn = document.createElement('button');

    toastContainer.classList.add('toast-container');
    messageDisplay.classList.add('toast-msg');
    closeBtn.classList.add('close-toast-btn');

    messageDisplay.textContent = msg;
    closeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>close</title><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" /></svg>`

    toastContainer.append(messageDisplay, closeBtn);

    return toastContainer
}

export function showToast(msg) {
  const appContainer = document.querySelector(".container");
  const toast = createToastElement(msg);
  
  appContainer.append(toast);

  const remove = () => {
    if (toast.parentNode) {
      toast.remove();
    }
  };

  const timeoutId = setTimeout(remove, 4000);

  toast.addEventListener("click", (e) => {
    if (e.target.closest("button")) {
      clearTimeout(timeoutId); 
      remove();
    }
  });
}