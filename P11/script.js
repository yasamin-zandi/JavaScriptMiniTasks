const numbers = document.querySelector(".input");
// const index = document.querySelector("#index");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");




function numbersToArray(numbers){
  numberArray=[];
  for ( let num of numbers){
    numberArray.push(num);
    }
    console.log(numberArray)
    return numberArray;
  
}


button.addEventListener("click", () => {
  result.textContent= numbersToArray(numbers.value)
});
