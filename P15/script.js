const semiAarray = document.querySelector("#semiArray");
const input = document.querySelector("#input");
// const index = document.querySelector("#index");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");



button.addEventListener("click", () => {
  const array= semiArray.value.split(",");
  
  const outArray = array.filter((item)=>{
    return item !== input.value; 
  })
 result.textContent = outArray
});
