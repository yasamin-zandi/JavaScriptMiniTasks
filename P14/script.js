const input = document.querySelector("#input");
const index = document.querySelector("#num");
// const index = document.querySelector("#index");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");

let strin = "lkl;lk;l"
strin.split()


function numbersToArray(array, num){
  let returnArray= array.splice(0,num)
  return array ;
  
}


button.addEventListener("click", () => {
  const array= input.value.split(",");

  result.textContent= numbersToArray(array, +index.value)
});
