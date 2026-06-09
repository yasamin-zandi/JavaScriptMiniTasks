

const input = document.querySelector("#input");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");




button.addEventListener("click", () => {
  let array = input.value.split(",");
  
 const bool = array.every((item)=>{
  return item.toLowerCase().includes("a");
 })
  result.textContent=bool; 
});