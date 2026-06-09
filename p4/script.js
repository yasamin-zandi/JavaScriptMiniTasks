const input = document.querySelector("#input");
const index = document.querySelector("#index");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");





button.addEventListener("click", () => {
 
  result.textContent=input.value[+index.value];
});
