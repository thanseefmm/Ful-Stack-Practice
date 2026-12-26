function say_hello() {
    console.log("Hello, World!");
}

say_hello();

function greet(name) {
    console.log(`hello ${name} !`);
}

greet("alice");
greet("bob"); 


function add(a, b) {
    console.log(a + b);
}
add(50,60);


//for each

let visitedlist=["saara","aadila","naflan","irfan"];

visitedlist.forEach(function(value,index) {
    console.log(`${index}: ${value}`);
}); 

for(let i=0; i<visitedlist.length; i++) {
    console.log(`${i}: ${visitedlist[i]}`);
}   
