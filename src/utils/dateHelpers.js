import {
  format,
  parseISO,
  isYesterday,
  isToday,
  isTomorrow,
  addDays,
  isThisYear,
  isWithinInterval,
  startOfDay,
  endOfDay,
} from "date-fns";

export function formatDateFormal(date) {
  if (!date) return "No due date";
  const dateObject = parseISO(date);
  return format(dateObject, "dd/MM/yyyy");
}

export function formatDate(date) {
  if (!date) return "No due date";
  const dateObject = parseISO(date);
  const yesterday = isYesterday(dateObject)
  const today = isToday(dateObject);
  const tomorrow = isTomorrow(dateObject);

  
  if(yesterday) {
    return "Yesterday"
  }
  if (today) {
    return "Today";
  }
  if (tomorrow) {
    return "Tomorrow";
  }
  if (isThisYear(dateObject)) {
    return format(dateObject, "d LLL");
  }

  return format(dateObject, "d LLL yyyy");
}

// export function getUpcomingTasks(daysInFuture) {
//   const now = new Date();
//   // Start at 00:00:00 seven days from now
//   const sevenDaysFromNow = startOfDay(addDays(now, daysInFuture));
//   // End at 23:59:59 today
//   const todayEnd = endOfDay(now);

//   return AppManager.getProjects()
//     .map((project) => {
//       return {
//         ...project,
//         tasks: project.tasks.filter((task) => {
//           if (!task.dueDate) return false;

//           const taskDate = parseISO(task.dueDate);

//           return isWithinInterval(taskDate, {
//             start: todayEnd,
//             end: sevenDaysFromNow,
//           });
//         }),
//       };
//     })
//     .filter((project) => project.tasks.length > 0); // Only return projects that have matching tasks
// }

// export function getTodayTasks() {
//   return AppManager.getProjects()
//     .map((project) => {
//       return {
//         ...project,
//         tasks: project.tasks.filter((task) => {
//           if (!task.dueDate) return false;

//           const taskDate = parseISO(task.dueDate);

//           return isToday(taskDate);
//         }),
//       };
//     })
//     .filter((project) => project.tasks.length > 0); // Only return projects that have matching tasks
// }