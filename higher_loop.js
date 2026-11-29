// const  map = new Map()
// map.set("IN" ,"India")
// map.set("USA" , "united stateof America")
// map.set("FI" , "France")

// for (const key of map) {
//     console.log(key);
    
// }
const  map = new Map()
map.set("IN" ,"India")
map.set("USA" , "united stateof America")
map.set("FI" , "France")

for (const [key,value] of map) {
    console.log(key , ":-" ,value);
    
}

//forin loop 
const myobject={
    js: "javascript", 
    cpp: "c++",
    j: "java"
}
for (const key in myobject) {
   console.log(`${key} short is :  ${myobject[key]}`);
    
}

//foreach
 const coding=["js","c","c++","cpp","j"]
//  coding.forEach (function(val){
//     console.log(val);
//  })


 //arrow
 coding.forEach((item,index,arr)=>{
    console.log(item , index ,arr);
 })