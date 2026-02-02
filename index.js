
function Roll(){
var randomNumber1 = Math.floor(Math.random() * 6) + 1; 
var randomDiceImage = "dice" + randomNumber1 + ".png";
var randomImageSource = "images/" + randomDiceImage;
var image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src", randomImageSource);

var randomNumber2 = Math.floor(Math.random() * 6) + 1;
var randomDiceImage2= "dice" + randomNumber2 + ".png";
var randomImageSource2 = "images/" + randomDiceImage2;  
var image2= document.querySelectorAll("img")[1];
image2.setAttribute("src", randomImageSource2);

var randomNumber3 = Math.floor(Math.random() * 6) + 1;
var randomDiceImage3 = "dice" + randomNumber3 + ".png";
var randomImageSource3 = "images/" + randomDiceImage3;
var image3 = document.querySelectorAll("img")[2];
image3.setAttribute("src", randomImageSource3);


if(randomNumber1 > randomNumber2 && randomNumber1 > randomNumber3){
    document.querySelector("h1").innerHTML = " Player 1 Wins!";
}
else if(randomNumber2 > randomNumber1 && randomNumber2 > randomNumber3){
    document.querySelector("h1").innerHTML = "Player 2 Wins! ";
}
else if(randomNumber3 > randomNumber1 && randomNumber3 > randomNumber2){    
    document.querySelector("h1").innerHTML = "Player 3 Wins!";
}
else{
    document.querySelector("h1").innerHTML = "Draw!";
}           

    
}

