//player 1
var randomNo1=Math.floor(Math.random()*6)+1;//1-6
var randomDiceImage=" dice"+randomNo1+".png";//dice1.png-dice6.png
var randomImageSource="img/"+randomDiceImage;//img/dice1.png-img/dice6.png
var image1=document.querySelectorAll("img")[0];
image1.setAttribute("src",randomImageSource);  

//player 2
var randomNo2=Math.floor(Math.random()*6)+1;//1-6
var randomDiceImage2=" dice"+randomNo2+".png";
var randomImageSource2="img/"+randomDiceImage2;
var image2=document.querySelectorAll("img")[1];
image2.setAttribute("src",randomImageSource2);  

if(randomNo1>randomNo2){
    document.querySelector("h1").innerHTML="player 1 wins";
}
else if(randomNo2>randomNo1){
    document.querySelector("h1").innerHTML="player 2 wins";
}
else{
    document.querySelector("h1").innerHTML="It's a draw!";
}