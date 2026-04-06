import { createProject } from "./models.js";
import { createTask } from "./models.js";
import { AppManager } from "./state.js";

const app = AppManager;

app.checkInboxObjectCreation();


console.log(app.getProjectLibrary())

// const inboxProject = createProject("Inbox", "inbox-01");

// console.log(inboxProject)
// const testProject02 = createProject("Test Project O2", "inbox-02");


// addProjectToLibrary(testProject02);

// const testTask = createTask(
//   "task item",
//   "task description",
//   "dueDate",
//   "priority",
// );

// addTaskToProject("inbox-01", testTask);



// deleteProjectfromLibrary('inbox-01')



// deleteTask("01", "inbox-01");

// console.log('After deletion: ', projectLibrary)

// console.log(getTask("01", "inbox-01"));

//EDIT OBJECT: take user input, put it in an object like below



// const updateTask = () => {}


  const form = document.getElementById('todo-form');

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);

    const newTask = createTask(
      data.get('title'),
      data.get('description'),
      data.get('dueDate'),
      data.get('priority')
    )

    app.addTaskToProject('inbox-01', newTask);
    console.log(app.getProjectLibrary())

  })