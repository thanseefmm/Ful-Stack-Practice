console.log("Hello, World!");

let firstName="mars";
let lastName="tech";
console.log("My name is "+firstName+" "+lastName);

let A=10;
let B=20;
console.log(a+b); 


let spayment=true;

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

//arithmetic operators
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


//increment & decrement

let points=1;

points++

let lang="mars tech";

 console.log("hello"+lang+"!");
 console.log(`hello ${lang}!`);

 console.log(2026-1996);
 console.log(2026-thas);

 //retetionl opretors
  console.log(10>5);
  console.log(10<5);
  console.log(10==5);
  console.log(10!=5);
  console.log(10>=5);
  console.log(10<=5);
  console.log(10==="5");


//logical operators
console.log(!true);//false
console.log(!false);//true

console.log(false || false);//false
console.log(true || false);//true
console.log(true || true);//true

console.log(false && false);//false
console.log(true && false);//false
console.log(true && true);//true 
 
console.log(!10);//false
console.log(!"ok");//fasle
console.log(!0);//true
console.log(!null);//true

console.log(10 || "ok");//10 true
console.log("yes" || null);//yes true
console.log("" || 25);//25 true
console.log(undefined || "aadhila");//aadhila true

console.log(10 && "ok");//ok true
console.log("yes" && null);//null false
console.log("" && 25);//"" false
console.log(undefined && "aadhila");//undefined false


Array

let students=["aadhila","mohammed","sara","ali"];
students.push("ahmed")


console.log(students[0]);
console.log(students[1]);
console.log(students[2]);
console.log(students[3]); 
console.log(students[4]);
console.log(students.length);
console.log(`we have ${students.length} students in our class.`);

