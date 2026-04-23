

let card=document.createElement("div")

card.classList.add("card")
document.body.append(card)
let formwrapper=document.createElement("div")
let form=document.createElement("form")
let header = document.createElement("div");
let h1 = document.createElement("h1");
let inputwrapper=document.createElement("div")
let input = document.createElement("input");
let button = document.createElement("button");
let ulwrapper=document.createElement("div")


card.classList.add("formwrapper")

card.classList.add("form")

header.classList.add("header");

h1.innerText = "Your To Do";

inputwrapper.classList.add("inputwrapper")
input.classList.add("input");
input.type = "text";
input.placeholder = "Add new task";

button.classList.add("button");
button.innerText = "+";

ulwrapper.classList.add("ulwrapper")

card.append(formwrapper)
formwrapper.append(form)
form.prepend(header); 
header.append(h1);
inputwrapper.append(input)
inputwrapper.append(button)
form.append(inputwrapper)
formwrapper.append(ulwrapper)


form.addEventListener("submit",function(e) {
    e.preventDefault()
    
    const value=input.value;
    if(value==="") return
    let listwrapper=document.createElement("ul")
    let li=document.createElement("li")
    let content=document.createElement("p")
    let buttondone=document.createElement("button")
let buttonremove=document.createElement("button")

buttondone.textContent = "✔"
buttonremove.textContent = "❌"              

let buttons=document.createElement("div")

   
    li.classList.add("listitem")
    listwrapper.classList.add("listwrapper")
    buttons.classList.add("buttons")

    content.innerText=value;

    listwrapper.append(content)

    listwrapper.append(li)

    ulwrapper.append(listwrapper)

    buttons.append(buttondone)
    buttons.append(buttonremove)
    listwrapper.append(buttons)
  
    buttondone.addEventListener("click", function() {
    let done=document.createElement("div")
    content.classList.add("done")
})
    buttonremove.addEventListener("click",function() {
          listwrapper.remove();
    })

    input.value="";
})








