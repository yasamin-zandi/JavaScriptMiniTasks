

const button = document.querySelector("#btn");
const result = document.querySelector("#result");
const add = document.querySelector("#add");
const del = document.querySelector("#delete");
const form = document.querySelector("#input-group");
const getArray1 = document.querySelector("#array1")
const getArray2 = document.querySelector("#array2")
// const key = document.querySelector("#key")





button.addEventListener("click", () => {
 
  
  let array1 = getArray1.value.split(",").map(item => isNaN(item) ? item.trim() : +item);
let array2 = getArray2.value.split(",").map(item => isNaN(item) ? item.trim() : +item);
  
  let array=[...array1, ...array2];
  

  result.textContent  = array.filter((item, index)=>{
    return array.indexOf(item)===index;
  }).sort().sort((a,b)=>{
    return a-b;
  })
 

});