const inputs = document.querySelectorAll(".input");
// const index = document.querySelector("#index");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");




function findText(item1, item2){
  if ( item2.includes(item1)){
    
    return item1+" "+ item2;
  }else{
    return item2+" "+item1;
  }
  
}


button.addEventListener("click", () => {
  console.log(inputs[0], inputs[1])
 
  result.textContent= findText(inputs[0].value,inputs[1].value);
});
