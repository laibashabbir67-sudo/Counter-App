let counterTextNode = document.getElementById("counter-display");
let buttonNode = document.getElementById("my-btn");

let count = 0;

buttonNode.addEventListener("click", function () {

    count++;

    if (count === 6 || count === 12 || count === 14) {
        counterTextNode.style.color = "red";
        counterTextNode.innerHTML = `
            ${count}
            <br>
            <span style="font-size:22px; font-weight:500;">
                these are special numbers!
            </span>
        `;
    } else {
        counterTextNode.style.color = "black";
        counterTextNode.innerText = count;
    }

});