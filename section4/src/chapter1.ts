/**
 * 함수 타입 표현식 (function type signature)
 */

// 다음과 같이 함수 타입을 타입 별칭과 함께 별도로 정의할 수 있다
type Add = (a: number, b: number) => number;

const add: Add = (a, b) => a + b;

// 함수 타입 표현식은 다음과 같이 여러개의 함수가 동일한 타입을 갖는 경우에 요긴하게 사용된다
const add1 = (a: number, b: number) => a + b;
const sub1 = (a: number, b: number) => a - b;
const multiply1 = (a: number, b: number): number => a * b;
const divide1 = (a: number, b: number): number => a / b;

// 함수 타입 표현식을 사용하면 아래와 같이 간결하게 만들 수 있음.
type Operation2 = (a: number, b: number) => number;

// 함수의 타입을 별도로 정의해 매개변수와 반환값의 타입을 정해두는 것이 함수 타입 표현식
const add2: Operation2 = (a, b) => a + b;
const sub2: Operation2 = (a, b) => a - b;
const multiply2: Operation2 = (a, b) => a * b;
const divide2: Operation2 = (a, b) => a / b;

/**
 * 호출 시그니쳐
 * (콜 시그니쳐)
 * 함수 타입 표현식과 동일하게 함수의 타입을 별도로 정의하는 방식
 * 자바스크립트에서는 함수도 객체이기 때문에 다음과 같이 호출 시그니쳐 아래에 프로퍼티를 추가 정의하는 것도 가능
 */

type Operation3 = {
  (a: number, b: number): number;
  name: string; // << 프로퍼티 추가 정의, 함수이자 일반 객체를 의미하는 타입으로 정의되며, 하이브리드 타입이라고 부름
};

const add3: Operation3 = (a, b) => a + b;
const sub3: Operation3 = (a, b) => a - b;
const multiply3: Operation3 = (a, b) => a * b;
const divide3: Operation3 = (a, b) => a / b;

add3.name;
