//mem0ry
//1) stack(for preemptive)
let myName="sayan";
let anotherName=myName;
anotherName="dutta"

console.log(myName);
console.log(anotherName);

//here value is NIN CHANGED because . in stack only change the COPY not the original 


//2)heap(non preemptive)

let user1={
    email: "sayan.@google.com",
    upiid:"123@ybi"

}
let user2 =user1

user2.email = "dutta.@google.com"

console.log(user1.email);
console.log(user2.email);

//here value is CHANGED because heap always use  the REFFERNCE 