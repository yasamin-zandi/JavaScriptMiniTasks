

const button = document.querySelector("#btn");
const result = document.querySelector("#result");
const add = document.querySelector("#add");
const del = document.querySelector("#delete");
const form = document.querySelector("#input-group");

id = 0;


function keepNumbers(...arrays) {
  return arrays.flat().filter((item) => {
    typeof item === "number";
  })
}


add.addEventListener("click", () => {
  const lastInput = document.querySelector(`#input${id}`)
  lastInput.placeholder = 'array'
  const newInput = document.createElement('input');
  newInput.type = "text";
  newInput.placeholder = "new array";
  newInput.classList.add('input');
  newInput.id = `input${++id}`;
  form.appendChild(newInput);
}
)

del.addEventListener("click", () => {
  if (id > 0) {
    let lastInput = document.querySelector(`#input${id}`)
    form.removeChild(lastInput)
    id = --id;
    if(id !==0){
      lastInput = document.querySelector(`#input${id}`);
    lastInput.placeholder = "new array";
    }
    
  }
})



button.addEventListener("click", () => {
  let inputs = document.querySelectorAll(".input");
  let outPut=[];
  for (let item of inputs){
    outPut.push(item.value.split(","))
  }
result.textContent=outPut.flat().filter((item)=>{
  return +item
}).sort()

});