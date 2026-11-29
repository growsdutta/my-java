let age=23;
if(age >18){
    console.log("can go ");
}



let mode="dark";
let color;
if(mode === "dark"){
    color="black";
}
if(mode === "light"){
    color="white";
}
console.log(color);




let result=(age>18 ?"adult" : "not adult");
console.log(result);
//pro way to write 
age>18? console.log("adult") : console.log("not adult");


// prompt("sayan");
// console.log(age);

//practice
let num = prompt("enter a number ");
if(num %5==0){
    console.log("the number is multiple of 5");
}else{
    console.log("No, sorry!");
}

//practice 2 grade problem
let score =prompt("enter your score");
let grade;
if(score>=90 && score<=100){
    grade="A";

}else if (score>=80 && score<=89){
    grade="B";

}else if(score>=70 && score<=79){
    grade="C";
}
console.log("grade is :",grade);