const mouseBox = document.getElementById("mouseBox");
const keyBox = document.getElementById("keyBox");
const button = document.getElementById("Btn");
const hoverText = document.getElementById("hoverText");
const clickText = document.getElementById("clickText");

function handleMouseMove(e) {
  mouseBox.textContent = `X: ${e.clientX}, Y: ${e.clientY}`;
}

function handleKeyDown(e) {
  keyBox.textContent = `Pressed: ${e.key.toUpperCase()}`;
}

function handleMouseEnter() {
  hoverText.textContent = "You Hovered the Button";
  clickText.textContent = "asdfdsa";
}

function handleMouseLeave() {
  hoverText.textContent = "sdfsdfsd";
}

function handleButtonClick() {
  clickText.textContent = "You Clicked the Button";
  hoverText.textContent = "asdfsad";
}

document.addEventListener("mousemove", handleMouseMove);
document.addEventListener("keydown", handleKeyDown);
button.addEventListener("mouseenter", handleMouseEnter);
button.addEventListener("mouseleave", handleMouseLeave);
button.addEventListener("click", handleButtonClick);
