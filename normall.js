const title = "Create login page";
const duration = 30;

if (!title) {
  console.log("Error: Title is required");
} else if (typeof duration !== "number") {
  console.log("Error: Duration must be a number");
} else if (duration <= 0) {
  console.log("Error: Duration must be greater than 0");
} else {
  console.log("Task is valid");
}




