let heading = document.getElementById("heading");

heading.textContent = "My First Webpage";

let message = document.getElementById("message");

message.textContent = "I am learning DOM Manipulation";

let extra = document.getElementById("extra");
extra.textContent = "Practice makes Progress";

let button = document.getElementById("myButton");

button.addEventListener("click", function() {
    heading.textContent = "You clicked the button!";
});

let title = document.getElementById("title");


let button1 = document.getElementById("changeButton");
button1.addEventListener("click", function(){
    title.textContent = "JavaScript is fun";
})

let buttonUndo = document.getElementById("undoButton");
buttonUndo.addEventListener("click", function(){
    title.textContent = "Welcome";
})


