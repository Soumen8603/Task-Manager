let tasks = []; 


const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');


function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    console.log("Tasks saved to localStorage.");
}


function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        
        tasks = JSON.parse(savedTasks); 
        tasks.forEach(task => {
            
            renderTask(task);
        });
    }
}


function renderTask(task) {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : ''; 

    
    const textSpan = document.createElement('span');
    textSpan.textContent = task.text;

 
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'task-actions';

    
    const completeBtn = document.createElement('button');
    completeBtn.textContent = 'Complete';
    completeBtn.className = 'complete-btn';
    completeBtn.addEventListener('click', () => toggleComplete(task, li));

   
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', () => deleteTask(task, li));

 
    li.appendChild(textSpan);
    actionsDiv.appendChild(completeBtn);
    actionsDiv.appendChild(deleteBtn);
    li.appendChild(actionsDiv);
    
    taskList.appendChild(li);
}


function addTask() {
    const taskText = taskInput.value.trim(); 

    if (taskText === '') {
        alert('Please enter a task before adding.');
        return; 
    }

    
    const newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask); 
    renderTask(newTask); 

    taskInput.value = ''; 
    saveTasks(); 
}

function toggleComplete(task, li) {
    task.completed = !task.completed; 
    li.classList.toggle('completed'); 
    saveTasks(); 
}

function deleteTask(task, li) {
    
    
    tasks = tasks.filter(t => t !== task); 

    
    li.remove();

    saveTasks(); 
}


addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

loadTasks();