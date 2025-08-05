// // for (let i = 5; i <= 50; i += 5) {
// //   console.log(i);
// // }
// // let favmovie = "captain america";
// // let guess = prompt("Enter your favorite movie to win a prize");
// // while (guess != favmovie && guess != " quite") {
// //   console.log("your fav movie is wrong  " + guess);
// //   guess = prompt("Enter your favorite movie");
// // }
// // if(guess == favmovie){
// //     console.log("congrate")
// // }
// // let fruits = ["apple", "banana", "orange", "mango"];
// // for (fruit of fruits) {
// //   console.log(fruit);
// // }
// // for (char of "nawed is a developer") {
// //   console.log(char);
// // }

// // let heros = [
// //   ["captain america", "thor", "ironman"],
// //   ["superman", "wonder woman", "flash"],
// // ];
// // {
// //   for (hero of heros) {
// //     console.log(hero);
// //     for (list of hero) {
// //       console.log(list);
// //     }
// //   }
// // }
// //Todo list
// // let todo = [];
// // let req = prompt("please enter your request");
// // while (true) {
// //   if (req == "quite") {
// //     console.log("quitting app");
// //     break;
// //   }
// //   if (req == "list") {
// //     console.log("____________");
// //     for (task of todo) {
// //       console.log(task);
// //     }
// //     console.log("__________");
// //   } else if (req == "add") {
// //     let task = prompt("please enter the task that you want to add");
// //     todo.push(task);
// //     console.log("task added");
// //   }
// // // }
// // let todo = [];
// // let req = prompt("Please enter your request (add, list, or quit):");

// // while (true) {
// //   if (req === "quit") {
// //     console.log("Quitting app...");
// //     break;
// //   } else if (req === "list") {
// //     console.log("__________");
// //    for(i of todo)
// //   //  for (let i = 0; i < todo.length; i++)
// // {
// //       console.log(`${i}: ${todo[i]}`);
// //     }
// //     console.log("__________");
// //   } else if (req === "add") {
// //     let task = prompt("Please enter the task you want to add:");
// //     todo.push(task);
// //     console.log("Task added");
// //   } else {
// //     console.log("Unknown command, please use 'add', 'list', or 'quit'");
// //   }

// //   // Re-prompt for next request
// //   req = prompt("Please enter your request (add, list, or quit):");
// // }\

// // objects

// let threadcontant={
//   username: "mdnawed",
//   conttent:[100,'post'],
//   like:1000,
//   repost: "photos",
//   tags: "nothings"
// }
// let student={
//   name:"Nawed",
//   age: 25,
//   city:"delhi",
//   marks:73
// };
// student.city="katihar"
// student.gender="male"
// student.marks="A"
// delete student.marks
// student.mark=[90,87,78]

// let students={
//   Nawed:{
//     Mark:73,
//     city:"bihar",

//   },
//   Arfat:{
//     marks:73,
// //     city:"barsoi"
// //   }
// // };
// let classinfo = [
//   {
//     Name:"Nawed",
//     Grdae:'A',
//     city:"Katihar"
//   },
//   {
//     Name:"iklakh",
//     grade:"A",
//     city:"siwan"
//   }
// ];

// const max = prompt("enter max number");
// const random =Math.floor(Math.random()*max)+1;
// let guess = prompt("guess the number");
// while(true){
//   if(guess==="quit"){
//     console.log("you quit");
//     break;
//   }
// if(guess === random){
//   console.log("you are right");
//   break;

// }else{
//   guess = prompt("your guess was wrong")
// }
// }
// let num=Math.floor(Math.random()*6);

// let cars ={
//     name:"maruti",
//     model: "Xuv500",
//     color:"yellow"

// }
// cars.name

// let person={
//     name:'Nawed',
//     age:25,
//     city:"katihar"
// }
// person.city="New York"
// person.country="Uinted State"
// let random = Math.floor(Math.random()*6);
//  console.log(random);
// function dicetwice(){
//     let random = Math.floor(Math.random()*6)+1;
//    console.log(random)
// }
// dicetwice();
// function myName(name,age){
//     console.log(`My Name is ${name} and age is ${age}`);
// }
// myName("Nawed", 25);

// function sumoftwo(a,b){
//     let sum=a+b;
//     console.log(sum);

// }
// sumoftwo(25,40);

// function avg(a , b, c){
//     let average =( a + b+ c)/3;
//     console.log(average);
// }
// avg(23,34,56);
// function table(num){
//     for(let i =num;i<=num*10;i+=num){
//         console.log(i);
//     }
// }
// table(6);
// function sumOfNum(n) {
//   let sum = 0;
//   for (let i = 1; i <= n; i++) {
//     sum += i;
//   }
//   return sum;
// }

// sumOfNum(6);\

// function outerline(){
//     let x= 10;
//     let y = 15;
//     let sum= x+y;
//     console.log(sum);
//     function innerline(){
//         console.log(x);
//     }
//     innerline();
// }

// outerline();
// let greet = "Hello";
// function changegreet() {
//   let greet = "Aslamoalekum";
//   console.log(greet);
//   function innergreet() {
//     console.log(greet);
//   }
// }
// console.log(greet);
// changegreet();

// const sum= function(a ,b){

//     return a + b;
// }
// console.log(sum(2,6))

// function multiplegreet(func,count){
//     for(let i=1;i<=count;i++){
//         func();
//     }
// }
// let greet = function(){
//     console.log("Aslamoalekum");
// }
// multiplegreet(greet,6);

// function oddEvenTest(request) {
//   if (request == "Odd") {
//     return function (n) {
//       console.log(!(n % 2 == 0));
//     };
//   } else if (request == "even") {
//     return function (n) {
//       console.log(n % 2 == 0);
//     };
//   } else {
//     console.log("wrong request");
//   }
// }
// oddEvenTest(8);
// let request="Odd";

// let calculator = {
//     add: function( a , b){
//         return a + b
//     },
//      sub: function( a , b){
//         return a - b
//     },
//      mul: function( a , b){
//         return a * b
//     }
// }

// console.log('hi there is a part of this project');
// setTimeout(() =>{
//     console.log("apna college");
// },4000);
// console.log("welcome back")


//  let id = setInterval(()=>{
//     console.log("hi nawed alam kaise ho");
// },5000);
// clearInterval(id)

// let square =(n)=>{
//     return n*n;

// }
// console.log(square(9));



//  let id =setInterval(() => {
//     console.log("Hellow Nawed")
// }, 2000);
// // clearInterval(id);
// setTimeout(()=>{
//     clearInterval(id)
// },10000)