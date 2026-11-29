//arrow function
let arrowMul=(a,b) =>{
    return a*b;

};
//normal function
 function mul(a,b){
    return a*b;
 };

// practice

function countVowels(str){
    let count =0;
    for(const char of str){
        if(char==="a"|| char==="e" || char==="i"||char==="o"||char==="u"){
            count++;
        }
    }

    console.log(count);
}

//using for Each loop
let nums =[1,2,3,4];

let calcSquare = (num) =>{
    console.log(num*num);
};
nums.forEach(calcSquare); // callback methhod 

//map() method 
let Square = nums.map(num=>num*num);
    console.log(Square);

let result=nums.map((nums,index)=>{
    return index +" : "+nums;
});
console.log(result);

let evenArr=nums.filter((val)=>{
    return val %2 !==0;
});

console.log(evenArr);
//Reduce
let numbers = [10, 20, 30, 40];

let sum = numbers.reduce((total, num) => {
    return total + num;
}, 0);

console.log(sum);



let max = numbers.reduce((maximum, num) => {
    return num > maximum ? num : maximum;
}, numbers[0]);

console.log(max);

//practice
let n = prompt("enter the number ");
let arr=[];
for(let i=1;i<=n;i++){
    arr[i-1]=i;
}
console.log(arr);
let sum1=arr.reduce((res,curr)=>{
    return res+ curr;

});
console.log(sum1);

let factorial =arr.reduce((res,curr)=>{
    return res* curr;

});
console.log(factorial);
