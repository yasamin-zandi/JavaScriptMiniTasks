const inputs = document.querySelectorAll(".input");

const button = document.querySelector("#btn");

const result = document.querySelector("#result");



function halfIt(item) {
  let len = item.length;
  return item.split("").splice(0,len/2-1).join("");
  
}

button.addEventListener("click", () => {
 result.textContent=halfIt(input.value);
});