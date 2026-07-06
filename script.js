let counterTextNode = document.getElementById("counter-display"); 
let buttonNode = document.getElementById("my-btn");

let count = 0;

buttonNode.addEventListener("click", function() {
    
    count = count + 1;
    counterTextNode.innerText = count;

    if(count === 6 || count === 12 || count === 14) {
         counterTextNode.style.color = "red";
        counterTextNode.innerText = count + " - these are special numbers!";
    }
    else {
         counterTextNode.style.color = "black";
    }
  
});