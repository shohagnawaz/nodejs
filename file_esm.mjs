// common js to esm (ecma script module)

// const { a } = require("./file");
// const { a : x } = require("./file3");

// const { add } = require("./utilise/add");
// const { subs } = require("./utilise/subs");
// console.log(a, x);
// const { add, subs } = require("./utilise/index");

// import subs from './utilise_esm/subs';

// console.log(add(x, a));
// console.log(subs(x, a));

import { a } from "./file2_esm.mjs";
import { a as x } from "./file3_esm.mjs";
import utils from "./utilise_esm/index.mjs";

console.log(utils.add(20, 10));
console.log(utils.biyog(x, a));
