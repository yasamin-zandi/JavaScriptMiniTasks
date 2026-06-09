const input = document.querySelector("#input");
// const index = document.querySelector("#index");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");




function findIndex(item){
  return item.value.indexOf("a"); 
  
}


button.addEventListener("click", () => {
 
  result.textContent=findIndex(input);
});
