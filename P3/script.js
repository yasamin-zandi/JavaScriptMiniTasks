const input = document.querySelector(".entry");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");



function checkType(item) {
  if ( +item.value){
    return "Number";
  }else{

    return  typeof item.value ;
  }
}

button.addEventListener("click", () => {
  result.textContent=checkType(input);
});
