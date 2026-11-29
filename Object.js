const employee={
    calTax(){
        console.log("tax rate is 10%");

    },
};
const sayandutta={
    salary:20000,

};
const sayandutta2={
    salary:20000,

};
const sayandutta3={
    salary:20000,

};
sayandutta.__proto__=employee;
sayandutta2.__proto__=employee;
sayandutta3.__proto__=employee;

class car{
    start (){
        console.log("start");
    }
    stop(){
        console.log("stop");
    }
    setBrand(Brand){
        this.brandName=this.brand
    }
}

let fortuner= new car();
fortuner.setBrand("fortuner");
let bmw =new car();
bmw.setBrand("BMW");

class person{
    constructor(){
        this.species="homo";

    }
    eat(){
        console.log("ear");

    }
}
class enginner extends person{
    constructor(branch){
        super();//to invoke parents cllass constructor
        this.branch=branch;

    }
    work(){
        console.log("solve problem");
    }
}
let engObj=new enginner("chemical engg");

//practice
class user{
    constructor(name,email){
        this.name= name;
        this.email=email;}
        viewdata(){
            console.log("data =" , DATA);
        }
    
}
class Admin extends user{
    constructor(name,email){
        super(name,email);
    }
        editdata(){
        DATA="some new value";
    }
}
let student1=new user("sayan", "duttasayn009@gmail.com");
let student2=new user("ram","ggjja@gmail.com");

let teacher =new user("ars","ars123@gmiail.com");
let admin =new  user ("Admin","admin234@gmail.com");

//singleton
//object literals 

const jsuser={
    name:"sayan",
    age:21,
    location : "bankura"

}
console.log(jsuser ["age"])

const tinderuser = new Object()//singleton object
tinderuser.id="1123abc"
tinderuser.name="sayan"

console.log(tinderuser);

const regularuser={
    email:"abc@gmal.com",
    fullname:{
        userfullname:{
        firstname:"sayan",
        lastname:"dutta"
    }
}
}
console.log(regularuser.fullname.userfullname);