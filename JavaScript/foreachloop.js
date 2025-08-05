console.log("hellow ");

// let foreachl=function (el){
//     console.log(el);
// }
// arr.forEach(foreachl);

// arr.forEach(function(el){
//     console.log(el);
// })

// let arr = [
//   { name: "nawed", marks: 77 },
//   { name: "ayaz", marks: 80 },
//   { name: "osama", marks: 75 },
// ];
// console.log(arr)
// arr.forEach((myname)=>{
//     console.log(myname.marks);
// });
// let dusra= arr.map((el)=>{
//     return el*3
// })
// let dusra= arr.map((el)=>{
//     return el.marks/10;
// })
// console.log(dusra);

// let even=arr.filter((num)=>(num%2==0));
// console.log(even)
// let eve = arr.filter((el) => {
//   return el % 2 != 0;
// });
// console.log(eve);

// console.log(arr);
// let finalval = arr.reduce((res, el) => res + el);
// console.log(finalval);

// let max = 0;
// for (let i = 1; i < arr.length; i++) {
//   if (max < arr[i]) {
//     max = arr[i];
//   }
// }
// let max = arr.reduce((max, el) => {
//   if (max < el) {
//     return el;
//   } else {
//     return max;
//   }
// });
let arr = [5, 3, 2, 4, 11, 10, 20, 222, 5, 6, 7];

// let allnumMul10 = arr.every((el) => {
//   if (el % 10 == 0) {
//     return el;
//   }
// });
// let min = arr.reduce((min, el) => {
//   if (min < el) {
//     return min;
//   } else {
//     return el;
//   }
// });
function getmiin(arr) {
  let min = arr.reduce((minn, el) => {
    if (minn < el) {
      return minn;
    } else {
      return el;
    }
  });
  return min;
}
getmiin(arr);
// console.log(min);

// console.log(arr);
