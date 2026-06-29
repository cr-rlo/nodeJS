// commonJS
/* const add = (a,b) => a+b;
const mult = (a,b) => a*b;
module.exports = {add, mult}; */

// ES Module
export const PI = 3.14159265359;

export function add(a,b){
  return a+b;
}

export class MathOps{
  mult(a,b){
    return a*b;
  }
}

export default function sub(a,b){
  return a - b;
}
// 모듈을 대표하는 값 => 불러오는 쪽에서 원하는 이름으로 자유롭게 불러와 사용할 수 있음