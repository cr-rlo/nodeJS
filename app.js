/* const {add: addMath, mult } = require('./math.js');

const {add: addVector, subt } = require('./vector.js');


console.log(addMath(1,2));

console.log(addVector({ x:1, y:2}, {x:3, y:4}));

require('./fileA')
require('./fileB')*/

// ES Module
import {PI, add, MathOps} from './math.js';
// import *as math from './math.js';
// import subtract, {PI, add} from './math.js';
// 모듈의 대표 값은 중괄호 밖에, 다른 값들은 각각의 이름 그대로 중괄호 안에 넣어서 함께 불러올 수 도 있음
// import {add as addMath, mult} from './math.js';
// import {add as addVector, sub} from './vector.js';


console.log(
  PI,
  add(PI,2),
  new MathOps().mult(PI,2)
);
