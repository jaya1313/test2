const apple=document.getElementById("apple");
const banana=document.getElementById("ba");
const grapes=document.getElementById("gr");
const orange=document.getElementById("or");
const selected=document.querySelector(".selected");

const fruits=["apple","banana","grapes","orange"];
let index=0;
apple.addEventListener("click",()=>{
    if(apple.style.backgroundColor==="brown"){
    apple.style.backgroundColor="pink";
    }
    
    else{
        apple.style.backgroundColor==="brown";
    }
});
banana.addEventListener("click",()=>{

    banana.style.backgroundColor="pink";
    banana.style.color="black";
    selected.innerText="b";
})
grapes.addEventListener("click",()=>{
    grapes.style.backgroundColor="pink";
    grapes.style.color="black";
})
orange.addEventListener("click",()=>{
    orange.style.backgroundColor="pink";
    orange.style.color="black";
})