export function createProject(title, id = self.crypto.randomUUID(), taskArray = []){
  return {
    title,
    id,
    taskArray
  }
}

export function createTask(title, description, dueDate, priority) {
  const id = self.crypto.randomUUID()
  return { 
    title, 
    description, 
    dueDate, 
    priority, 
    id, 
    completed:false,
    projectID: "",
  }
}
