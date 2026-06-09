const input = document.querySelector("#input");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");




button.addEventListener("click", () => {
  let array = input.value.split(",");
  
  for( let item of array){
    array[array.indexOf(item)] = +item; 
  }
  const sum = array.reduce((sum, item)=>{
     
     return sum + item
  }, 0)

  result.textContent=sum/array.length;
});

