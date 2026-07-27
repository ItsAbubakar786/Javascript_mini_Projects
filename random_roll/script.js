const rollButton = document.getElementById("myButton");
const labelOne = document.getElementById("myLable1");
const labelTwo = document.getElementById("myLable2");
const labelThree = document.getElementById("myLable3");

const MIN_VALUE = 1;
const MAX_VALUE = 6;

function getRandomRoll() {
  return Math.floor(Math.random() * (MAX_VALUE - MIN_VALUE + 1)) + MIN_VALUE;
}

function updateRollLabels() {
  labelOne.textContent = getRandomRoll();
  labelTwo.textContent = getRandomRoll();
  labelThree.textContent = getRandomRoll();
}

rollButton.addEventListener("click", updateRollLabels);
