/**
 * 타입 추론
 */

let a = 10; // 타입스크립트는 기본적으로 초기값의 타입을 추론해준다. a : number 와 동일
let b = 'hello';
let c = {
  id: 1,
  name: '김민규',
  profile: {
    nickname: 'kmg',
  },
  urls: ['http://192.168.0.45'],
}; // c: { id: number, name: string, profile: { nickname: string}, urls: string[] }

let { id, name, profile } = c;

const abc = { one: 1, two: 'hello', three: true };
let { one, two, three } = abc;

function func(message = 'hello') {
  // 매개변수의 타입도 기본값에 따라 추론한다.
  // 함수의 반환값의 타입은 return의 값으로 추론한다.
  return 'hello';
}

// 추론할 정보가 있으면 추론이 되고 없으면 추론이 되지 않는다

// 초기값이 없으면 암묵적으로 any 타입으로 추론
// any 타입에 값을 넣으면 number나 string 같은 타입으로 변화하는 것을 <진화> 라고 함.
let d; // d: any
d = 10; // d: number
d.toFixed();
// d.toUpperCase(); // number 타입에는 지원하지 않는 함수

d = 'hello';
d.toUpperCase();
// d.toFixed(); // string 타입에는 지원하지 않는 함수

const num = 10; // const로 선언하면 10의 리터럴 타입으로 추론된다. 왜냐? const는 변하지 않는, <상수>이기 때문
const str = 'hello'; // hello의 리터럴 타입으로 추론

let arr = [1, 'string']; // arr는 number 또는 string 타입을 담을 수 있는 배열로 추론
