export function filterCompletedTasks(project) {
  return project.taskArray
    ? project.taskArray.filter((task) => task.isCompleted)
    : 0;
}

export function filterActiveTasks(project) {
  const filtered = project.taskArray
    ? project.taskArray.filter((task) => !task.isCompleted)
    : 0;

  const newObj = {
    taskArray: [...filtered],
  };
  return newObj;
}

export function filterCompletedTasksV2(project) {
  const filtered = project.taskArray
    ? project.taskArray.filter((task) => task.isCompleted)
    : 0;
  const newObj = {
    taskArray: [...filtered],
  };
  return newObj;
}
