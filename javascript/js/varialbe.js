console.log("Hello, World!");

let firstName="mars";
let lastName="tech";
console.log("My name is "+firstName+" "+lastName);

let a=10;
let b=20;
console.log(a+b); 


let payment=true;

if (payment==true){
    console.log("Payment received.");
}else{
    console.log("Payment not received.");
}

let whoIsHere="admin";

if(whoIsHere=="user"){
    console.log("User is here.");
}else if(whoIsHere=="admin"){
    console.log("Admin is here.");
}else if(whoIsHere=="student"){
    console.log("student");
}else{
    console.log("guest");
}



//AND operators &&
let logged=true;
let ipayment=true;

if(logged==true && payment==true){
    console.log("u can buy");
}else{
    console.log("can`t buy");
}

//OR operators ||
let elogin=true;
let mlogin=false;

if(elogin || mlogin){
    console.log("logged in");
}else{
    console.log("u have not been logged in");
}


let marks=90;

if(marks>=90){
    console.log("A+");
}else if(marks>=80){
    console.log("A");
}else if(marks>=70){
    console.log("B");
}else if(marks>=60){
    console.log("C");
}else if(marks>=50){
    console.log("D");
}else{
    console.log("F");    
}

//data types
let age =23;
console.log(typeof age);

let name="mars tech";
console.log(typeof name);

let payment=true;
console.log(typeof payment);    

let yes=null;
console.log(typeof yes);

let notDefined;
console.log(typeof notDefined);

arithmetic operators
let x=10 + 20;
   console.log(x);

let y=10 - 20;
    console.log(y);

let z=10 * 20;
    console.log(z);  

let a=10 / 20;
    console.log(a);    

let b=10 % 20;
    console.log(b); 
    
let result=10;
result++;
console.log(result);

let result2=10;
result2--;
console.log(result2);