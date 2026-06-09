const input = document.querySelector("#input");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");




button.addEventListener("click", () => {
  let array = input.value.split(",");

array.sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));

  

  result.textContent= array;
});