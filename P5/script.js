const input = document.querySelector("#input");
// const index = document.querySelector("#index");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");




function removeThree(item){
  let outCome= item.split(""); 
  outCome.splice(0,3); 
  return outCome.join("");
  
}


button.addEventListener("click", () => {
 
  result.textContent=removeThree(input.value);
});
