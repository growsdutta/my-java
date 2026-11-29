//this keyword = current context k bare m batata h 

const user ={
    username:"sayan",
    price:6666,
    welcomemessage: function(){
        console.log(`${this.username} , welcome to website`);
        console.log(this);
    }

}
// user.welcomemessage()
// user.username="lalu"//here we change the context
// user.welcomemessage() //so print lalu here 

console.log(this);//empty object //very important 




// function one(){
//     let username="syan"
//     console.log(this);
// }
// one()


//without arrow func
const one = function(){
    let username="sayan"
    console.log(this.username);
}

//with arrow func
const one1 = ()=>{
    let username="sayan"
    console.log(this.username);//empty object 
    console.log(this);//undefined
}

// //with return
// const add =(num1,num2)=>{
//     return num1+num2

// }
// console.log(add(3,4));

//without return (cann't use {})
const add=(num1,num2)=>(num1+num2)
console.log(add(3,4));

