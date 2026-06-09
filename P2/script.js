const inputs = document.querySelectorAll(".num");

const button = document.querySelector("#calc");

const result = document.querySelector("#result");

let numbers = [];
for (let input of inputs) {
  numbers.push(input.value);
}

function checkType(item1, item2) {
  let types = [];
}

button.addEventListener("click", () => {
  let numbers = [];

  for (let input of inputs) {
    numbers.push(+input.value);
  }
  console.log(numbers);

  if (typeof numbers[0] === "number" && typeof numbers[1] === "number") {
    if ((!Number.isInteger(numbers[0]) && !Number.isInteger(numbers[1]))|| (Number.isInteger(numbers[0]) && Number.isInteger(numbers[1])) ) {
      if (numbers[0] === numbers[1]) {
        result.textContent = "دو عدد مقدار و نوع برابر دارند.";
      } else {
        result.textContent = "دو عدد مقدار برابر ندارند.";
      }
    } else {
      result.textContent = "دو عدد نوع برابر ندارند.";
    }
  } else {
    result.textContent = "دو مقدار ورودی عدد نیستند.";
  }
});
