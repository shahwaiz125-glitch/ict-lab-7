// Array to store tasks
const tasks = [];

// Function to add a task
function addTask(task) {
    if(task == "" || task == undefined){
        console.log("task cannot be empty");
    }else if(tasks.includes(task)){
        console.log("task already in the todo list");
    }else{
        tasks.push(task);
        console.log("Task added: " + task);
  }
}

//mark a task as done
function markDone(index){
    if(index >= 1 && index <= tasks.length){
        tasks[index-1] = tasks[index-1]+" done";
    }else{
        console.log("Invalid index");
    }
}

//update a task
function updateTask(index, newText){
    if(index >= 1 && index <= tasks.length){
        if(newText == "" || newText == undefined){
            console.log("new task cannot be empty");
        }else{
            tasks[index-1] = newText;
        }
    }else{
        console.log("Invalid index");
    }
}

//count how many tasks done
function countPending(){
    let count = 0;
    for(let i =0; i< tasks.length; i++){
        if(!tasks.includes("done")){
            count= count +1;
        }
    }
    return count;
}


// Function to remove a task by its index
function removeTask(index) {
  if (index >= 0 && index < tasks.length) {
    var removedTask = tasks.splice(index, 1);
    console.log("Task removed: " + removedTask);
  } else {
    console.log("Error: Invalid task index.");
  }
}

// Function to display all tasks
function displayTasks() {
  console.log("To-Do List:");
  for (var i = 0; i < tasks.length; i++) {
    console.log((i + 1) + ": " + tasks[i]);
  }
}

// Function to clear all tasks
function clearTasks() {
  tasks.length = 0;
  console.log("All tasks cleared.");
  /*
  it works because declaring 'tasks' with 'const' only prevents reassigning the
  variable to a new array which would give a typeerror.setting 'tasks.length = 0'
  mutates the existing array in place at the samememory location truncating all
  elements without reassigning the variable.
*/
}

console.log();
addTask("Ict lab 7");
addTask("Pf assignment 3");
addTask(); // cannot be empty
addTask("Pf assignment 3"); // cannot be a duplicate

addTask("calculus assignment 3");
displayTasks();

console.log("adding and checking tasks");
markDone(1); //should work
displayTasks();
markDone(0); // should give index out of range

console.log("updating tasks");
updateTask(1,"FE lab presentation");
displayTasks();

console.log("count tasks not yet done");
let x =countPending();
console.log(x);

console.log("removing 3rd task");
removeTask(2);
displayTasks();

console.log("clearing tasks");
clearTasks();
displayTasks();