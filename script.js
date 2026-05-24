document.addEventListener('DOMContentLoaded',() => {
const todoInput =document.getElementById("todo-input")
const addTaskButton = document.getElementById("add-task-btn")
const todoList = document.getElementById("todo-list")


let tasks =JSON.parse(localStorage.getItem('tasks')) || []

tasks.forEach(task => renderTAsk(task) 
    
);

addTaskButton.addEventListener('click', () =>{
    const taskText = todoInput.value.trim()
    if(taskText === "")return;

    const newTask ={
        id: Date.now(),
        Text: taskText,
        completed: false
    }
    tasks.push(newTask)
    savetasks();
    renderTAsk(newTask)
    todoInput.value = "";
    console.log(tasks);
    
})
function renderTAsk(task){
    console.log(task.Text);
    
    const li = document.createElement("li")
    if(task.completed) li.classList.add('completed')

    li.setAttribute('data-id',task.id)
    li.innerHTML = `
    <span>${task.text}</span>
    <button> delete </button>`
   li.addEventListener('click',(e)  =>{
    if(e.target.tagname === 'BUTTON') return;
    task.completed = !task.completed
    li.classList.toggle('completed')
    savetasks()
   })
   li.querySelector('button').addEventListener('click', (e) => {
    e.stopPropagation() // prevent toggle from fireing
    tasks =  tasks.filter(t => t.id !== task.id)
    li.remove()
    savetasks()
   })
    

    todoList.appendChild(li)
    
}


function savetasks(){
    localStorage.setItem('tasks',JSON.stringify(tasks))
}
});
