const input = document.querySelector("#input");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");




button.addEventListener("click", () => {
  let array = input.value.split(",");
  // array.indexOf
  for( let item of array){
    array[array.indexOf(item)] = +item; 
  }

  result.textContent=array.sort().reverse();
});