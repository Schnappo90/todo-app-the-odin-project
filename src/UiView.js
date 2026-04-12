export const saveView = (project) => {
  localStorage.setItem("lastSelectedView", JSON.stringify(project));
};

export const fetchSavedView = () => {
  const view = localStorage.getItem("lastSelectedView");
  if (!view) return null;

  try {
    return JSON.parse(view);
  } catch (error) {
    return null;
  }
};