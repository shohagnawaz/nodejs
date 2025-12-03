const { a } = require("./file");
const { a : x } = require("./file3");
// const { add } = require("./utilise/add");
// const { subs } = require("./utilise/subs");
// console.log(a, x);
const { add, subs } = require("./utilise/index");

console.log(add(x, a));
console.log(subs(x, a));
