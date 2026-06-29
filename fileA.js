/* const counter = require('./counter')

console.log('1', counter.getCount())
counter.increment()
console.log('2', counter.getCount())*/

import { getCount, increment } from './counter.js?v=1';
// 같은 모듈을 임포트 하더라도 경로 문자열이 달라지면 새로운 모듈로 인식되므로 캐싱되지 않음

console.log("1.", getCount());
increment();
console.log("2.", getCount());