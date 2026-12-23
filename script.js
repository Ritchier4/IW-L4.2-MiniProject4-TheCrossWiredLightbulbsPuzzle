// YOUR CODE HERE
console.log("Script Running.");

const lightbulb1 = document.querySelector("#lightbulb1");
const lightbulb2 = document.querySelector("#lightbulb2");
const lightbulb3 = document.querySelector("#lightbulb3");
const lightbulb4 = document.querySelector("#lightbulb4");
const lightbulb5 = document.querySelector("#lightbulb5");
const lightbulb6 = document.querySelector("#lightbulb6");
const lightbulb7 = document.querySelector("#lightbulb7");
const lightbulb8 = document.querySelector("#lightbulb8");
const lightbulb9 = document.querySelector("#lightbulb9");

const switch1 = document.querySelector("#switch1");
const switch2 = document.querySelector("#switch2");
const switch3 = document.querySelector("#switch3");
const switch4 = document.querySelector("#switch4");
const switch5 = document.querySelector("#switch5");
const switch6 = document.querySelector("#switch6");
const switch7 = document.querySelector("#switch7");
const switch8 = document.querySelector("#switch8");
const switch9 = document.querySelector("#switch9");

const changeLights = () => {
    if(switch1.checked) {
        lightbulb3.classList.toggle("active");
        lightbulb8.classList.toggle("active");
        console.log(lightbulb3);
    }
    if(switch2.checked) {
        lightbulb1.classList.toggle("active");
        lightbulb7.classList.toggle("active");
    }
    if(switch3.checked) {
        lightbulb4.classList.toggle("active");
        lightbulb6.classList.toggle("active");
        lightbulb8.classList.toggle("active");
    }
    if(switch4.checked) {
        lightbulb2.classList.toggle("active");
        lightbulb9.classList.toggle("active");
    }
    if(switch5.checked) {
        lightbulb5.classList.toggle("active");
        lightbulb3.classList.toggle("active");
    }
    if(switch6.checked) {
        lightbulb1.classList.toggle("active");
        lightbulb4.classList.toggle("active");
    }
    if(switch7.checked) {
        lightbulb2.classList.toggle("active");
        lightbulb3.classList.toggle("active");
    }
    if(switch8.checked) {
        lightbulb5.classList.toggle("active");
        lightbulb9.classList.toggle("active");
    }
    if(switch9.checked) {
        lightbulb6.classList.toggle("active");
        lightbulb7.classList.toggle("active");
    }
}

switch1.addEventListener("click", changeLights);
switch2.addEventListener("click", changeLights);
switch3.addEventListener("click", changeLights);
switch4.addEventListener("click", changeLights);
switch5.addEventListener("click", changeLights);
switch6.addEventListener("click", changeLights);
switch7.addEventListener("click", changeLights);
switch8.addEventListener("click", changeLights);
switch9.addEventListener("click", changeLights);

const lightAll = () => {
    lightbulb1.classList.toggle("active");
    lightbulb2.classList.toggle("active");
    lightbulb3.classList.toggle("active");
    lightbulb4.classList.toggle("active");
    lightbulb5.classList.toggle("active");
    lightbulb6.classList.toggle("active");
    lightbulb7.classList.toggle("active");
    lightbulb8.classList.toggle("active");
    lightbulb9.classList.toggle("active");
}

const restartGame = () => {
    
}