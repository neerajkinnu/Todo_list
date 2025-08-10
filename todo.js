
let taskList=JSON.parse(localStorage.getItem('storedTasks2')) || [];

let inputTask = document.querySelector('#input-task');
let inputDate = document.querySelector('#input-date');
let taskDisplay;
displayTask();
function addTask(){
    if(inputTask.value!==''){
        taskList.push({item: inputTask.value,
                            date:   inputDate.value});
        inputTask.value='';
        inputDate.value='';
        displayTask();
    }
}
        
function displayTask(){
    taskDisplay=document.querySelector('.todo-screen');
    taskDisplay.innerHTML='';
    for(let i=0;i<taskList.length;i++){
        let  {item,date} = taskList[i];
        taskDisplay.innerHTML+=`
                                                <span class="display-tasks">${item}</span>
                                                <span class="display-tasks">${date}</span>

                                                <button class="delete-tasks" onclick = "taskList.splice(${i},1);displayTask();">Delete</button>
                                                `;
    }
    // localStorage.setItem('storedList',JSON.stringify(taskList));
    let stri = JSON.stringify(taskList);
    localStorage.setItem('storedTasks2',stri);
    console.log(stri);


}
