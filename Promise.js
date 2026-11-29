// const fetchData=()=>{
//     return new Promise((resolve,reject)=>{
//         const success=false;
//         setTimeout(()=>{
//             if(success){
//                 resolve("data fetch successfully")
                    
//                 }else{
//                     reject("failed to fetch data")

//                 }
//             },4000);
//         })
//     }
// fetchData()
//     .then((message) => {
//         console.log(message);
//     })
//     .catch((error) => {
//         console.log(error);
//     });



// let promise=new Promise((resolve,reject)=>{
//     console.log("i made a promise");
//     resolve(123);
// });


// let promise = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         resolve("Data received");
//     }, 2000);

// });


//promise chain
function asyncFunc1(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data1");
            resolve("success");
        },4000);
    });
}
function asyncFunc2(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data2");
            resolve("success");
        },4000);
    });
}

console.log("fetching data 1...");
let p1=asyncFunc1();
p1.then((res)=>{
    console.log("fetching data 2....");
    let p2=asyncFunc2();        //chainig
    p2.then((res)=>{

    });
});


