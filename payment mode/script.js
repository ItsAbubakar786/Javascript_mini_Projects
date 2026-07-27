const myCheckBox = document.getElementById("myCheckBox");
const visaBtn = document.getElementById("visaBtn");
const masterCard = document.getElementById("masterCard");
const payPal = document.getElementById("payPal");

const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const payResult = document.getElementById("payResult");

mySubmit.onclick = function () {
  if (myCheckBox.checked) {
    subResult.textContent = `you are liked`;
  } else {
    subResult.textContent = `you are not liked`;
  }

  if (visaBtn.checked) {
    payResult.textContent = "you are paying with visa";
  } else if (masterCard.checked) {
    payResult.textContent = "you are paying with ymasterCard";
  } else if (payPal.checked) {
    payResult.textContent = "you are paying with paypal";
  } else {
    payResult.textContent = "you must select a payment type";
  }
};
