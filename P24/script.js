

const button = document.querySelector("#btn");
const result = document.querySelector("#result");
const add = document.querySelector("#add");
const del = document.querySelector("#delete");
const form = document.querySelector("#input-group");
const getArray = document.querySelector("#array")
const key = document.querySelector("#key")

function sortObjects(obj, keyName){
return obj.sort((a,b)=>a[keyName].localeCompare(b[keyName]));
}



button.addEventListener("click", () => {

  const array =new Function(`return [${getArray.value.trim()}]`)
  const obj = array();
  console.log(obj)
  console.log(sortObjects(obj, key.value));
  
  result.textContent=JSON.stringify(obj);
});