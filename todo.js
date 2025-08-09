// const input = document.getElementById("input-box");
// const button = document.querySelector("button");
// let ul = document.getElementById("list-container");
// button.addEventListener('click', () =>{
//     if(input.value === ''){
//         alert("You Must Type a Task!");
//     }
//     else{
//         let li = document.createElement("li");
//         li.innerHTML = `${input.value}`;
//         ul.appendChild(li);
//         const span = document.createElement("span");
//         span.innerHTML = '\u00d7';
//         li.appendChild(span);
//     }
//     input.value = '';
//     saveData();
// });

// ul.addEventListener("click",(e) => {
//     if(e.target.tagName === "LI"){
//         e.target.classList.toggle("checked");
//     }
//     else if(e.target.tagName === "SPAN"){
//         e.target.parentElement.remove();
//     }
//     saveData();
// },false);

// function saveData(){
//     localStorage.setItem("data",ul.innerHTML);
// }

// function showData(){
//     ul.innerHTML = localStorage.getItem("data");
// }
// showData();

const input = document.getElementById("input-box");
const button = document.querySelector("button");
let ul = document.getElementById("list-container");
button.addEventListener('click',addTask);
input.addEventListener('keydown',(e) => {
    if(e.key === 'Enter'){
        addTask();
    }
});
function addTask(){
    if(input.value === ''){
        alert("You Must Type a Task to add!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = `${input.value}`;
        ul.appendChild(li);
        const span = document.createElement("span");
        span.innerHTML = '\u00d7';
        li.appendChild(span);
    }
    input.value = '';
    saveData();
}

ul.addEventListener("click",(e) => {
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
    }
    saveData();
},false);

function saveData(){
    localStorage.setItem("data",ul.innerHTML);
}

function showData(){
    ul.innerHTML = localStorage.getItem("data");
}
showData();