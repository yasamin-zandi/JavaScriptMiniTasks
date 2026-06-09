const inputs = document.querySelectorAll(".num");

const button = document.querySelector("#calc");


const totalShow=document.querySelector("#result");

let numbers = [];
for (let input of inputs) {
  numbers.push(input.value);
}

button.addEventListener("click", () => {
  let numbers = [];
  for (let input of inputs) {
    numbers.push(+input.value);
  }
  console.log(numbers);

  const total = numbers.reduce((accumulator, item) => {
    return accumulator + item;
  }, 0);

  console.log("جمع کل اعداد:", total);
  totalShow.textContent="جمع کل اعداد: "+ total;
  
});
