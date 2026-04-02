// Home work #1
const gmailInput = document.getElementById("gmail_input");
const gmailButton = document.getElementById("gmail_button");
const gmailResult = document.getElementById("gmail_result");

gmailButton.onclick = function () {
    const gmailValue = gmailInput.value;

    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (gmailRegex.test(gmailValue)) {
        gmailResult.innerText = "Valid gmail";
    } else {
        gmailResult.innerText = "Invalid gmail";
    }
};

// #2
/* const child = document.querySelector(".child_block");
const parent = document.querySelector(".parent_block");

let positionX = 0;

const moveChild = function () {
    if (positionX < 450) {
        positionX ++;
        child.style.left = `${positionX}px`;
        requestAnimationFrame(moveChild);
    }
    }
moveChild(); */


// Home work #2-lesson 
// #1
const child = document.querySelector(".child_block");
const parent = document.querySelector(".parent_block");

let positionX = 0;
let positionY = 0;

const maxWidth = parent.offsetWidth - child.offsetWidth;
const maxHeight = parent.offsetHeight - child.offsetHeight;

let direction = "right";

const moveChild = function () {
  if (direction === "right") {
    positionX++;
    if (positionX >= maxWidth) direction = "down";
  } 
  else if (direction === "down") {
    positionY++;
    if (positionY >= maxHeight) direction = "left";
  } 
  else if (direction === "left") {
    positionX--;
    if (positionX <= 0) direction = "up";
  } 
  else if (direction === "up") {
    positionY--;
    if (positionY <= 0) direction = "right";
  }

  child.style.left = positionX + "px";
  child.style.top = positionY + "px";

  setTimeout(moveChild, 10);
};

moveChild();

// #2

const seconds = document.getElementById("seconds");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let count = 0;
let timer = null;

startBtn.onclick = function () {
  if (timer !== null) return;

  timer = setInterval(function () {
    count++;
    seconds.innerText = count;
  }, 800);
};

stopBtn.onclick = function () {
  clearInterval(timer);
  timer = null;
};

resetBtn.onclick = function () {
  clearInterval(timer);
  timer = null;
  count = 0;
  seconds.innerText = count;
};


