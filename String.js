// let str="Sayan"
// console.log(str[2]);

// //template literals
// let sentence="pen price is 10 rupees";
// console.log(sentence);
// console.log(typeof sentence);

// let str1="Sayan\tDutta"; //\t is count as 1 string 
// console.log(str1.length);

// //cant cange original value

// console.log(str1.toLowerCase());

// console.log(str1.toUpperCase());

// console.log(str1.trim());

// let str2="0123456789"
// console.log(str2.slice(2,5));

// console.log(str.concat(str2));

// console.log(str.replace("a","r"));

// console.log(str1.charAt(3));

// //question
// let fullname=prompt("enter the name");
// let username="@"+ fullname + fullname.length;
// console.log(username);


const name="sayan"
const reppoCount=30

console.log(`hello my name is ${name} and my reponame is ${reppoCount} `);


 const gameName = new String ('sayangame ')
 console.log(gameName[2]);
 console.log(gameName.__proto__);
 console.log(gameName.toUpperCase());
 const newString=gameName.substring(0,4)
 console.log(newString);

 const anotheersting = gameName.slice(-1,4)
 console.log(anotheersting);//slice is for -ve value index



 const url="https://sayan.com/sayan%2dautta"
 console.log(url.replace("%2"  ,'_'));

 //string from array

 console.log(gameName.split('?'));