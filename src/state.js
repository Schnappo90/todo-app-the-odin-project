// state.js
export const AppManager = (() => {
  const projectLibrary = [];

  function saveProjects(projects) {
    localStorage.setItem("projects", JSON.stringify(projects));
  }

  const checkInboxObjectCreation = () => {
    const inbox = projectLibrary.find((project) => project.id === "inbox-01");

    if (!inbox) {
      const obj = {
        title: "Inbox",
        id: "inbox-01",
        taskArray: [],
      };

      projectLibrary.push(obj);
    }
  };

  const getProjectLibrary = () => [...projectLibrary];

  const getTask = (taskID, projectID) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id
    );
    if (!targetProject) {
      return console.warn(
        `No project with ID: ${projectID} found in Project Library`,
      );
    }

    const targetTask = targetProject.taskArray.find(
      (task) => taskID === task.id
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
      (project) => projectID === project.id
    );
    if (!targetProject) {
      return console.warn(
        `No project with ID: ${projectID} found in Project Library`,
      );
    }

    targetProject.taskArray.push(task);

    task.projectID = targetProject.id; //add ProjectID to task to associate it with its parent
  };

  const deleteTask = (taskID, projectID) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id
    );

    if (!targetProject) {
      return console.warn(
        `No project with ID: ${projectID} found in Project Library`,
      );
    }

    const targetTask = targetProject.taskArray.find(
      (task) => taskID === task.id
    );

    if (!targetTask) {
      return console.warn(
        `No task with ID: ${taskID} found in ${targetProject.title}`,
      );
    }

    const taskIndex = targetProject.taskArray.find(
      (task) => taskID === task.id
    );

    targetProject.taskArray.splice(taskIndex, 1);
  };

  const editTask = (projectID, taskID, newObj) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id,
    );
    if (!targetProject) return console.warn("No project found");

    const taskIndex = targetProject.taskArray.indexOf(
      (task) => taskID === task.id
    );
    if (!targetTask) return console.warn("No task found");
    const targetTask = targetProject.taskArray.find(
      (task) => taskID === task.id
    );

    targetProject.taskArray[taskIndex] = {
      ...targetTask,
      ...newObj,
    };

    //save
  };

  const changeCompletedStatus = (taskID, projectID, status) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id
    );
    if (!targetProject) return console.warn("No project found");

    const targetTask = targetProject.taskArray.find(
      (task) => taskID === task.id
    );

    if (!targetTask) return console.warn("No task found");

    targetTask.isCompleted = status;
  };

  const transferTask = (currentProjectID, taskID, newProjectID) => {
    const currentProject = projectLibrary.find(
      (project) => currentProjectID === project.id
    );

    const newTargetProject = projectLibrary.find(
      (project) => newProjectID === project.id
    );
    if(!currentProject || !newTargetProject) return
    const taskIndex = currentProject.taskArray.indexOf(
      (task) => taskID === task.id
    );
    const targetTask = currentProject.taskArray.find(
      (task) => taskID === task.id
    );

    if(!taskIndex || !targetTask) return

    const objCopy = {
      ...targetTask,
      projectID: newProjectID,
    };

    currentProject.taskArray.splice(taskIndex, 1);
    newTargetProject.taskArray.push(objCopy)

  };

  return {
    saveProjects,
    checkInboxObjectCreation,
    getProjectLibrary,
    getTask,
    deleteProjectfromLibrary,
    addProjectToLibrary,
    addTaskToProject,
    deleteTask,
    editTask,
    changeCompletedStatus,
  };
})();
