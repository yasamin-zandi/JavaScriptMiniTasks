const numbers = document.querySelectorAll(".input");
// const index = document.querySelector("#index");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");




function findMax(num1, num2){
  if (num1>num2){
    return "1"
  }else{
    return "0"
  }
  
}


button.addEventListener("click", () => {
  result.textContent= findMax(+numbers[0].value, +numbers[1].value);
});
