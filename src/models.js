//models.js
export function createProject(title, id = self.crypto.randomUUID(), taskArray = []){
  return {
    title,
    id,
    taskArray
  }
}

export function createTask(title, description, notes, dueDate, priority) {
  const id = self.crypto.randomUUID()
  return { 
    title, 
    description,
    notes, 
    dueDate, 
    priority, 
    id, 
    isCompleted:false,
    projectID: "",
  }
}
