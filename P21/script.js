

const input = document.querySelector("#input");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");




button.addEventListener("click", () => {
  let array = input.value.split("،");
  
 maxLength= array[0].length;
 for ( let item of array){
  if ( item.length>maxLength){
    console.log(item.length);
    maxLength=item.length;
  }
 }
  result.textContent=maxLength; 
});