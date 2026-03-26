var screen = document.getElementById("screen");

// add value
function press(val){
  screen.value += val;
}

// clear
function clearScreen(){
  screen.value = "";
}

// delete last
function del(){
  screen.value = screen.value.slice(0, -1);
}

// calculate
function calculate(){
  try{
    screen.value = eval(screen.value);
  }catch{
    screen.value = "Error";
  }
}