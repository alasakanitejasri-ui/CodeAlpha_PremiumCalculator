const display = document.getElementById("display");
function append(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
}

function calculate(){

try{
display.value = eval(display.value);
}
catch{
display.value = "Error";
}

}

function square(){
try{
display.value = Math.pow(eval(display.value),2);
}
catch{
display.value = "Error";
}
}

function squareRoot(){
try{
display.value = Math.sqrt(eval(display.value));
}
catch{
display.value = "Error";
}
}

document.addEventListener("keydown",(e)=>{

const allowed = "0123456789+-*/.%";

if(allowed.includes(e.key)){
display.value += e.key;
}

if(e.key === "Enter"){
calculate();
}

if(e.key === "Backspace"){
display.value = display.value.slice(0,-1);
}

if(e.key === "Escape"){
clearDisplay();
}

});