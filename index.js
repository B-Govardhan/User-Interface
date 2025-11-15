//DOM Manipulation Structure:

//1.Grabbing HTML Elements.

let zero = document.getElementById("Zero");
let saveel = document.getElementById("save-el");


//2.Variable's Declaration.

let count = 0;


//3.Logics and Uploading to HTML Element.

function Increment() {
    count += 1;
    zero.innerText = count;
}

function Decrement() {
    count -= 1;
    zero.innerText = count;
}

function Save(){
    countarr = count + ",";
    saveel.textContent += countarr;
}

function Reset(){
    countarr = "";
    saveel.textContent = countarr;
    zero.innerText = 0;
}