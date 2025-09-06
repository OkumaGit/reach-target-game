var pos = 0;
let score = parseInt(localStorage.getItem("score")) || 0;
let movementY = 0;
let movementX = 0;
const goal = document.querySelector(".goal");
goal.style.top = 100 + "px";
goal.style.left = 100 + "px";
const animate = document.querySelector(".animation");
const playField = document.querySelector(".playField");
const scoreElement = document.querySelector(".score");
const controlsGrid = document.querySelector(".controls-grid");

const updateScore = () => {
  localStorage.setItem("score", score);
  scoreElement.innerText = "Score: " + localStorage.getItem("score");
};

const clean = () => {
  console.log("clear");
  score = 0;
  localStorage.setItem("score", score);
  scoreElement.innerText = "Score: " + localStorage.getItem("score");
};
// localStorage.clear();

const controls = (event) => {
  if (
    (event.key == "ArrowUp" || event.target.className == "Up") &&
    movementY != 0 // adding fields borders
  ) {
    movementY -= 50;
    animate.style.top = movementY + "px";
  } else if (
    (event.key == "ArrowDown" || event.target.className == "Down") &&
    movementY != 350
  ) {
    movementY += 50;
    animate.style.top = movementY + "px";
  } else if (
    (event.key == "ArrowLeft" || event.target.className == "Left") &&
    movementX != 0
  ) {
    movementX -= 50;
    animate.style.left = movementX + "px";
  } else if (
    (event.key == "ArrowRight" || event.target.className == "Right") &&
    movementX != 350
  ) {
    movementX += 50;
    animate.style.left = movementX + "px";
  } else if (
    event.target.className == "UpLeft" &&
    (movementX != 0 || movementY != 0)
  ) {
    movementY -= 50;
    movementX -= 50;
    animate.style.left = movementX + "px";
    animate.style.top = movementY + "px";
  } else if (
    event.target.className == "DownLeft" &&
    (movementX != 0 || movementY != 350)
  ) {
    movementY += 50;
    movementX -= 50;
    animate.style.left = movementX + "px";
    animate.style.top = movementY + "px";
  } else if (
    event.target.className == "DownRight" &&
    (movementX != 350 || movementY != 350)
  ) {
    movementY += 50;
    movementX += 50;
    animate.style.left = movementX + "px";
    animate.style.top = movementY + "px";
  } else if (
    event.target.className == "UpRight" &&
    (movementX != 350 || movementY != 0)
  ) {
    movementY -= 50;
    movementX += 50;
    animate.style.left = movementX + "px";
    animate.style.top = movementY + "px";
  } else {
    console.log("didnt work");
  }
  console.log(
    "key:",
    event.key,
    "class:",
    event.target.className,
    "movementX,Y:",
    movementX,
    movementY,
    "animate:",
    animate.style.left,
    animate.style.top
  );
};

const hover = () => {
  let size = 0;
  animate.style.width = size + "px";
  animate.style.height = size + "px";
};

animate.addEventListener("mouseout", (e) => {
  setTimeout(() => {
    e.target.style.width = "50px";
    e.target.style.height = "50px";
  }, 500);
});

const move = () => {
  if (pos >= 150) {
    pos = 0;
    animate.style.top = pos;
    animate.style.left = pos;
  } else {
    pos = 175;
    animate.style.top = 175 + "px";
    animate.style.left = 175 + "px";
  }
};

const newGoalPosition = (event) => {
  randomTop = Math.floor(Math.random() * 8) * 50;
  randomLeft = Math.floor(Math.random() * 8) * 50;
  goal.style.top = randomTop + "px";
  goal.style.left = randomLeft + "px";
  console.log("Random top in  NewGame: ", randomTop, randomLeft);
  if (event && event.target && event.target.className == "NewGameBtn") {
    console.log("worked");
    updateScore();
  }
};

const hitGoal = () => {
  if (
    goal.style.top == animate.style.top &&
    goal.style.left == animate.style.left
  ) {
    console.log("Score increased");
    score = parseInt(localStorage.getItem("score")) + 1;
    localStorage.setItem("score", score);

    newGoalPosition();
  }
  updateScore();
};

document.addEventListener("click", (event) => {
  controls(event);
  console.log("goal.style.top: ", goal.style.top);
  hitGoal();
});

document.addEventListener("keydown", (event) => {
  controls(event);
  console.log("keydown happened");
  hitGoal();
});
