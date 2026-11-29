//js arrray is resizabe //
//shallow copy .




let marks =[23,56,78,34,45];
console.log(marks);
console.log(marks.length);
console.log(typeof marks);
// for(let i=0; i<marks.length; i++){
//     console.log(marks[i]);
// }

// //another type of loop
// for(let mark of marks){
//     console.log(mark);
// }
let sum=0;
for(let mark of marks){
  sum+=mark;
}
let avg=sum/(marks.length);
console.log(`the avarage is :${avg}`);

//practise
let items=[120,340,234,890,900];
let i=0;
for(let val of items){
    console.log(`value at index ${i}=${val}`);
    let offer= val/10;
    items[i]=items[i]-offer;
    console.log(`value after offer =${items[i]}`);
    i++;

}

//function
let removed=marks.pop(56);//delet from last 
console.log(removed);

marks.push(77);
console.log(marks);

let str= marks.toString();
console.log(str);

//for copy method
console.log(marks.slice());

//array.splice(start, deleteCount, item1, item2, ...);
let fruits1 = ["Apple", "Mango", "Banana", "Orange"];
fruits1.splice(1, 1);
console.log(fruits1);

let fruits2 = ["Apple", "Banana", "Orange"];
fruits2.splice(1, 0, "Mango");
console.log(fruits2);

let fruits3 = ["Apple", "Mango", "Banana"];
fruits3.splice(1, 1, "Orange");
console.log(fruits3);

//delete from first 
let removed1 = fruits1.shift();
console.log(fruits1);
console.log(removed1);


let myArr=[1,2,3,4,5,6]
myArr.push(6)
myArr.pop(2)
myArr.shift()
myArr.unshift(9)//add at first

console.log(myArr);


//array to string 
const newArr= myArr.join()
console.log(myArr);
console.log(newArr);

//slice ,splice
console.log("A" ,myArr);
const myn1=myArr.slice(1,3)


console.log(myn1);
console.log("B" ,myArr);

const myn2= myArr.splice(1,3)//array particially change 
console.log("c" , myArr);
console.log(myn2);


//merge 2 array 
const name =["amina","malay" ,"niloy"]
const roll =["2","4","88"]

// //1)
name.concat(roll)
console.log(name);
// //2)
 name.push(roll)
 console.log(name);
//3) using spread operator
const name_roll=[...name, ...roll]
console.log(name_roll);
