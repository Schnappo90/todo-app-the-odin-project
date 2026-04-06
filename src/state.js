// state.js
const AppManager = (() => {
  const projectLibrary = [];

  const getProjectLibrary = () => [...projectLibrary];

  const getTask = (taskID, projectID) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id,
    );
    if (!targetProject) {
      return console.warn(
        `No project with ID: ${projectID} found in Project Library`,
      );
    }

    const targetTask = targetProject.taskArray.find(
      (task) => taskID === task.id,
    );

    return { ...targetTask };
  };

  const deleteProjectfromLibrary = (projectID) => {
    const projectIndex = projectLibrary.indexOf(
      (project) => projectID === project.id,
    );

    if (!projectID) return console.warn(`${projectID} could not be found`);

    projectLibrary.splice(projectIndex, 1);
  };

  const addProjectToLibrary = (project) => {
    projectLibrary.push(project);
  };

  const addTaskToProject = (projectID, task) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id,
    );
    if (!targetProject) {
      return console.warn(
        `No project with ID: ${projectID} found in Project Library`,
      );
    }

    targetProject.taskArray.push(task);

    task.projectID = targetProject.id; //add ProjectID to task to associate it with its parent
  };

  const testTask = createTask(
    "task item",
    "task description",
    "dueDate",
    "priority",
  );

  const deleteTask = (taskID, projectID) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id,
    );

    if (!targetProject) {
      return console.warn(
        `No project with ID: ${projectID} found in Project Library`,
      );
    }

    const targetTask = targetProject.taskArray.find(
      (task) => taskID === task.id,
    );

    if (!targetTask) {
      return console.warn(
        `No task with ID: ${taskID} found in ${targetProject.title}`,
      );
    }

    const taskIndex = targetProject.taskArray.find(
      (task) => taskID === task.id,
    );

    targetProject.taskArray.splice(taskIndex, 1);
  };

  const editTask = (projectID, taskID, newObj) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id,
    );
    if (!targetProject) return console.warn("No project found");

    const taskIndex = targetProject.taskArray.indexOf(
      (task) => taskID === task.id,
    );
    if (!targetTask) return console.warn("No task found");
    const targetTask = targetProject.taskArray.find(
      (task) => taskID === task.id,
    );

    targetProject.taskArray[taskIndex] = {
      ...targetTask,
      ...newObj,
    };

    //save
  };

  const changeCompletedStatus = (taskID, projectID, status) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id,
    );
    if (!targetProject) return console.warn("No project found");

    const targetTask = targetProject.taskArray.find(
      (task) => taskID === task.id,
    );

    if (!targetTask) return console.warn("No task found");

    targetTask.isCompleted = Boolean(status);
  };

  const form = document.getElementById("todo-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);

    const newTask = createTask(
      data.get("title"),
      data.get("description"),
      data.get("dueDate"),
      data.get("priority"),
    );

    addTaskToProject("inbox-01", newTask);
    console.log(projectLibrary);
  });
})();
