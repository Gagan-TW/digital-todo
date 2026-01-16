// digital to-do list application
let tasks = [
  {title: "Sample Task", completed: true},
  {title: "Learn JavaScript", completed: false},
  {title: "Build a project", completed: true},
  {title: "Write documentation", completed: false},
  {title: "Test the application", completed: false},
  {title: "Deploy to production", completed: true},
  {title: "Fix bugs", completed: false},
  {title: "Review code", completed: true}
];

// Render function: displays tasks on screen without modifying the array
function render() {
  let output = ""; // Start with empty output
  
  // Loop through tasks array
  for (let i = 0; i < tasks.length; i++) {
    let task = tasks[i];
    // Determine status text
    let statusText = task.completed ? "Completed" : "Pending";
    let statusClass = task.completed ? "completed" : "pending";
    
    // Add HTML card for each task using template string
    output += `
      <div class="task-card ${statusClass}">
        <div class="task-title">${task.title}</div>
        <div class="task-status">Status: <span>${statusText}</span></div>
        <div class="task-actions">
          <button class="task-btn" onclick="toggleTask(${i})">Mark Complete</button>
          <button class="task-btn delete-btn" onclick="deleteTask(${i})">Delete</button>
        </div>
      </div>
    `;
  }
  
  // Put the full output into the task container using innerHTML
  document.getElementById("task-list").innerHTML = output;
}

// Toggle function: updates the completed status of a task
function toggleTask(index) {
  // Toggle the completed property: true becomes false, false becomes true
  tasks[index].completed = !tasks[index].completed;
  
  // Re-render the table to show the updated status
  render();
}

// Delete function: removes a task from the tasks array
function deleteTask(index) {
  try {
    // Validate index: check if it's a valid number and within array bounds
    if (index < 0 || index >= tasks.length || isNaN(index)) {
      throw new Error("Invalid task index. Cannot delete this task!");
    }
    
    // Remove the task from the array using splice
    tasks.splice(index, 1);
    
    // Re-render to show updated list
    render();
  } catch (error) {
    // Catch error and show safe message
    alert("Error: " + error.message);
  }
}

// Add button function: adds new task when button is clicked
function addTask() {
  // Get the input value from the task input field
  let inputValue = document.getElementById("task-input").value;
  
  // Validate: check if input is empty or only whitespace
  if (inputValue.trim() === "") {
    // Show polite error message
    alert("Please enter a task. The field cannot be empty!");
    return;
  }
  
  // Create a new task object
  let newTask = {
    title: inputValue,
    completed: false
  };
  
  // Add the new task to the tasks array
  tasks.push(newTask);
  
  // Clear the input field
  document.getElementById("task-input").value = "";
  
  // Re-render to show the new task
  render();
}

// Connect the Add button onclick handler
document.getElementById("add-btn").onclick = addTask;

// Call render once on page load to display existing tasks
render();