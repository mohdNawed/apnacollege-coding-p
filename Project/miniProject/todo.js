let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");
btn.addEventListener("click", function () {
  let item = document.createElement("li");
  item.innerText = inp.value;
  let cenbtn = document.createElement("button");
  cenbtn.innerText = "Delete";
  item.appendChild(cenbtn);
  ul.appendChild(item);
  inp.value = "";
});
ul.addEventListener("click", function (e) {
  if (e.target.nodeName == "BUTTON") {
    let listItem = e.target.parentElement;
    listItem.remove();
  }
});
ul.style.backgroundColor = "red";
ul.style.marginRight = "30px";
