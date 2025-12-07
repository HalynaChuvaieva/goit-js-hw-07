function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const changeBtn = document.querySelector('.change-color');
const body = document.querySelector('body');
const colorName = document.querySelector('.color');
changeBtn.addEventListener("click", handleCLick);

function handleCLick(event){
  const random = getRandomHexColor();
  body.setAttribute("style", `background-color: ${random}`);
  colorName.textContent = random;
}