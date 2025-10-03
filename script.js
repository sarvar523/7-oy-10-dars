// Elementlarni olish
 let input1 = document.querySelector("#num1");
  let input2 = document.querySelector("#num2");
let  result = document.querySelector("#result");

document.querySelector("#btnAdd").addEventListener("click", () => {
  result.textContent = "Natija: " + (+input1.value + +input2.value);
});

document.querySelector("#btnSub").addEventListener("click", () => {
  result.textContent = "Natija: " + (+input1.value - +input2.value);
});

document.querySelector("#btnMul").addEventListener("click", () => {
  result.textContent = "Natija: " + (+input1.value * +input2.value);
});

document.querySelector("#btnDiv").addEventListener("click", () => {
  if (+input2.value === 0) {
    result.textContent = "Natija: 0 ga bo‘lish mumkin emas!";
  } else {
    result.textContent = "Natija: " + (+input1.value / +input2.value);
  }
});
