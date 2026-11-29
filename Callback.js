// console.log("one");
// console.log("two");
// setTimeout(()=>{
//     console.log("sayan");

// },4000);

// console.log("four");
// console.log("five");


//callback(1)
function sum(a,b){
    console.log(a+b);

}
function calcualtor(a,b, sumcallback){
    sumcallback(a,b);
}
calcualtor(1,2,sum);

//(2)
function getData(dataId,getNextdata){
    setTimeout(()=>{
        console.log("data",dataId);
        if(getNextdata){
            getNextdata();
        }
    },3000);
}


getData(1,()=>{
    getData(2,()=>{
        getData(3,()=>{
            getData(4);       //callback hell pyramid of dum
        });
            
    });
});


//promise chaing
getData(1)
    .then((res)=>{
       return getData(2); 
    })
    .then((res)=>{
        return getData(3);
    })
    .then((res)=>{
        console.log(res);
    });


//callback hell(nesting)
let age = 20;
if(age>=18){
    if(age>=60){

    
    console.log("senior");
}else{
    console.log("middle");

}
}else{
    console.log("child");
}