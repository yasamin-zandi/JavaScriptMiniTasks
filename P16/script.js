const input = document.querySelector("#input");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");



function Negative(item) {
  let len = item.length;
  return item.split("").splice(0,len/2-1).join("");
  
}

button.addEventListener("click", () => {
  let array = input.value.split(",");
  let numOfNeg = 0;  
  const output= array.filter((item)=>{
    
    return +item <0; 

  })
  result.textContent=output.length;

});