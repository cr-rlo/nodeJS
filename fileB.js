/* const counter = require('./counter')

console.log('3', counter.getCount())
counter.increment()
console.log('4', counter.getCount())*/

// ES module
import { getCount, increment } from './counter.js';

console.log("3.", getCount());
increment();
console.log("4.", getCount());