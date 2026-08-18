const tasks = [
  {
    title: "Create login page",
    duration: 30
  },
    {
    title: "Create login page",
    duration: 0
  },
  {
    title: null,
    duration: 45
  },
  {
    title: "Create forgot password page",
    duration: "20"
  }
]


for(task of tasks) {
  if (!task.title) {
    console.log("Error: Title is required");
  } else if (typeof task.duration !== "number") {
    console.log("Error: Duration must be a number");
  } else if (task.duration <= 0) {
    console.log("Error: Duration must be greater than 0");
  } else {
    console.log("Task is valid");
  }
}
