// state.js

const saveToLocal = (projects) => {
  localStorage.setItem("projects", JSON.stringify(projects));
}

const loadFromLocal = () => {
  const data = localStorage.getItem("projects");

  if (!data) return [];

  try {
    return JSON.parse(data);
  } catch (error) {
    console.error("JSON parse error:", error.message);
    return [];
  }
}

export const AppManager = (() => {
  //   const projectLibrary = [];

  const projectLibrary = loadFromLocal();

  const checkInboxObjectCreation = () => {
    const inbox = projectLibrary.find((project) => project.id === "inbox-01");

    if (!inbox) {
      const obj = {
        title: "Inbox",
        id: "inbox-01",
        taskArray: [],
      };

      projectLibrary.push(obj);
      saveToLocal(projectLibrary);
    }
  };

  const getProjectLibrary = () => [...projectLibrary];

  const getProject = (projectID) => {
    return projectLibrary.find(project => projectID === project.id)
  }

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
    if(projectID === 'inbox-01'){
        return console.log('Cannot delete Inbox');
    } 
        
    const projectIndex = projectLibrary.findIndex(
      (project) => projectID === project.id,
    );

    if (projectIndex === -1)
      return console.warn(`${projectID} could not be found`);

    projectLibrary.splice(projectIndex, 1);
    saveToLocal(projectLibrary);
  };

  const addProjectToLibrary = (project) => {
    projectLibrary.push(project);
    saveToLocal(projectLibrary);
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
    saveToLocal(projectLibrary);
  };

  const deleteTask = (taskID, projectID) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id,
    );

    if (!targetProject) {
      return console.warn(
        `No project with ID: ${projectID} found in Project Library`,
      );
    }

    const taskIndex = targetProject.taskArray.findIndex(
      (task) => taskID === task.id,
    );

    if (taskIndex === -1)
      return console.warn("Task cannot be found in target project.");

    targetProject.taskArray.splice(taskIndex, 1);
    saveToLocal(projectLibrary);
  };

  const editTask = (projectID, taskID, newObj) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id,
    );
    if (!targetProject) return console.warn("No project found");

    const taskIndex = targetProject.taskArray.findIndex(
      (task) => taskID === task.id,
    );
    if (taskIndex === -1) return console.warn("No task found");
    const targetTask = targetProject.taskArray.find(
      (task) => taskID === task.id,
    );

    targetProject.taskArray[taskIndex] = {
      ...targetTask,
      ...newObj,
    };

    saveToLocal(projectLibrary);
  };

  const editProject = (projectID, newValue) => {

    const targetProject = projectLibrary.find(
      (project) => projectID === project.id,
    );
    if (!targetProject) return console.warn("No project found");

    const index = projectLibrary.findIndex(project => projectID === project.id)


    projectLibrary[index] = {
      ...targetProject,
      title: newValue,
    }

    // targetProject = {
    //   ...newObj,
    // };

    saveToLocal(projectLibrary);
  }

  const changeCompletedStatus = (taskID, projectID, status) => {
    const targetProject = projectLibrary.find(
      (project) => projectID === project.id,
    );
    if (!targetProject) return console.warn("No project found");

    const targetTask = targetProject.taskArray.find(
      (task) => taskID === task.id,
    );

    if (!targetTask) return console.warn("No task found");

    targetTask.isCompleted = status;
    console.log("Saving to local storage. New status:", targetTask.isCompleted);
    saveToLocal(projectLibrary);
  };

  const transferTask = (currentProjectID, taskID, newProjectID) => {
    const currentProject = projectLibrary.find(
      (project) => currentProjectID === project.id,
    );

    const newTargetProject = projectLibrary.find(
      (project) => newProjectID === project.id,
    );
    if (!currentProject || !newTargetProject) return;
    const taskIndex = currentProject.taskArray.findIndex(
      (task) => taskID === task.id,
    );
    const targetTask = currentProject.taskArray.find(
      (task) => taskID === task.id,
    );

    if (taskIndex === -1 || !targetTask) return;

    const objCopy = {
      ...targetTask,
      projectID: newProjectID,
    };

    currentProject.taskArray.splice(taskIndex, 1);
    newTargetProject.taskArray.push(objCopy);
    saveToLocal(projectLibrary);
  };

  return {
    checkInboxObjectCreation,
    getProjectLibrary,
    getProject,
    getTask,
    deleteProjectfromLibrary,
    addProjectToLibrary,
    addTaskToProject,
    deleteTask,
    editTask,
    editProject,
    changeCompletedStatus,
    transferTask,
  };
})();
