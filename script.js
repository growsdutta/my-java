let div = document.querySelector("div");
console.dir(div);

let heading=document.querySelector("h3");


let h4= document.querySelector("h4");
console.dir(h4.innerText);

h4.innerText=h4.innerText + "from babin!";

//practice

let divs=document.querySelector(".box");
console.dir(divs);

let idx=1;
for(div of divs){
    div.innerText=`new unique value $(idx)`;
    idx++;
}