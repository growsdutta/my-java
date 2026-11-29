const userloggedin = true
const deditcard =true
const loggedinfromgoogle =true 
const loggedfromemail = true 

if(userloggedin && deditcard && 2==3){
    console.log("allow to buy ");

}
if(loggedfromemail || loggedinfromgoogle){
    console.log("user logged in");
}


//for multiple choice . usse switch case 
const month =2
switch (month){
    case 1:
        console.log("jan");
        break;
    case 2 :
        console.log("feb");
        break;
    default:
        console.log("default case match");
        break;       
}