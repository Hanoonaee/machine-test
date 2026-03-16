// const num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let value = prompt("Enter numbers separated by comma");
let num = value.split(",").map(Number);

const even = num.filter((n) => n%2 === 0);
console.log("Even numbers:", even);
