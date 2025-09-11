const button=document.querySelector("#circle")//selecting the button of day-night button
button.addEventListener("click",click_animation)
function click_animation(){
    button.classList.add("bar_animation")
}