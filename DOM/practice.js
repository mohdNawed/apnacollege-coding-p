// const { createElement } = require("react");

// let para1 = document.createElement("p");
// para1.innerText = "Hey I am red";
// document.querySelector("body").append(para1);
// para1.style.backgroundColor = "red";

// let h3 = document.createElement("h3");
// h3.innerText = "hey i am blue";
// document.querySelector("body").append(h3);
// h3.style.color = "green";

// let div = document.createElement("div");
// document.querySelector("body").append(div);
// div.style.border = "3px solid black";
// div.style.backgroundColor = "pink";
// div.innerText = "Hey I am a div";

// let h1 = document.createElement("h1");
// h1.innerText = "i am in div";
// div.append(h1);
// let para2 = document.createElement("p");
// h1.innerText = "i am in div";
// div.append(para2);
// Remove this line in browser JS environment
// const { createElement } = require("react");

// let para1 = document.createElement("p");
// para1.innerText = "Hey I am red";
// document.querySelector("body").append(para1);
// para1.style.backgroundColor = "red";

// let h3 = document.createElement("h3");
// h3.innerText = "Hey I am blue";
// document.querySelector("body").append(h3);
// h3.style.color = "green";

// let div = document.createElement("div");
// document.querySelector("body").append(div);
// div.style.border = "3px solid black";
// div.style.backgroundColor = "pink";
// div.innerText = "Hey I am a div";

// let h1 = document.createElement("h1");
// h1.innerText = "I am in div";
// div.append(h1);

// let para2 = document.createElement("p");
// para2.innerText = "I am also in div";
// div.append(para2);

// let button = document.createElement("button");
// let input = document.createElement("input");
// button.innerText = "Click Me";

// document.querySelector("body").append(input);
// document.querySelector("body").append(button);
// button.setAttribute("id", "btn");
// input.setAttribute("placeholder", "username");
// let btn = document.querySelector("#btn");
// btn.classList.add("btnstyle");
// btn.style.backgroundColor = "blue";
// btn.style.color = "red";
// document.querySelector("#btn").style.backgroundColor = "blue";
// let h1 = document.createElement("h1");
// h1.innerHTML = "<u>DOM practice </u>";
// h1.style.textDecoration = "underline wavy black";
// document.querySelector("body").append(h1);

let button = document.createElement("button");
let input = document.createElement("input");
button.innerText = "Click Me";

document.querySelector("body").append(input);
document.querySelector("body").append(button);
button.setAttribute("id", "btn"); // Fixed ID
input.setAttribute("placeholder", "username");

let btn = document.querySelector("#btn");
btn.classList.add("btnstyle");
btn.style.backgroundColor = "blue";
btn.style.color = "red";

let h1 = document.createElement("h1");
h1.innerHTML = "DOM practice ";
h1.style.textDecoration = "underline wavy black";
document.querySelector("body").append(h1);

let p = document.createElement("p");
p.innerHTML = "Nawed is <b>Full Stack Developer</b>";
document.querySelector("body").append(p);
