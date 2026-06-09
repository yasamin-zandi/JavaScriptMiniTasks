const number = document.querySelector(".input");
// const index = document.querySelector("#index");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");




function findEven(num){
  if ( num%2===0){
    return "1"
  }else{
    return "0"
  }
  
}


button.addEventListener("click", () => {
  result.textContent= findEven(+number.value);
});
