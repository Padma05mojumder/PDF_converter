const button=document.querySelector("#circle")//selecting the button of day-night button
button.addEventListener("click",click_animation)
/*day-night bar animation*/ 
function click_animation(){
    if(document.body.style.backgroundColor=="black")
    {   
        setTimeout(function(){
        if(button.classList!="bar_reverse_animation")
            button.classList.remove("bar_animation")
        button.classList.add("bar_reverse_animation")
        document.body.style.backgroundColor="white"
        document.body.style.color="black"
        },100)
    }
    else{
        setTimeout(function(){
        if(button.classList!="bar_animation")
            button.classList.remove("bar_reverse_animation")
        button.classList.add("bar_animation")
        document.body.style.backgroundColor="black"
        document.body.style.color="white"
        },100)
    }}

