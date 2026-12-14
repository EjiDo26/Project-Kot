/*let HThree=document.querySelector("h3")
HThree.textContent ="Какой-то текст"
let Div=document.querySelectorAll("div")
Div.textContent ="Ответы"
let n=document.querySelector(".popularQ")
n.textContent ="Вопросы"*/
let over = document.querySelector("div.over")
let form = document.querySelector("#form")
function onClick(){
    over.classList.remove("hidden")
}
over.addEventListener("click", function(){
    over.classList.add("hidden")
})
let button=document.querySelector("button.button")
button.addEventListener("click", onClick)
form.addEventListener("click", function (event){
    event.stopPropagation()
})



