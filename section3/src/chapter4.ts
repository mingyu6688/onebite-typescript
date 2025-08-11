/**
 * 대수 타입
 * -> 여러 개의 타입을 합성해서 새롭게 만들어낸 타입
 * -> 합집합 타입과 교집합 타입이 존재합니다
 */

/**
 * 1. 합집합 - Union 타입
 * Union 타입으로는 원하는 만큼 타입을 확장해 사용할 수 있다. undefined나 null {} 같은 타입을 계속 추가 가능
 */

let a: string | number | boolean;
a = 1;
a = 'hello';

a = true;

let arr: (number | string | boolean)[] = [1, 'hello', true];

// type Dog = {
//   name: string;
//   color: string;
// };

// type Person = {
//   name: string;
//   language: string;
// };

type Union1 = Dog | Person;

let union1: Union1 = { name: '', color: '' };

let union2: Union1 = { name: '', language: '' };

let union3: Union1 = { name: '', color: '', language: '' };

// let union4: Union1 = { name: '' }; // 에러 발생, Union1이라는 합집합에 포함되어 있지 않기 때문

/**
 * 2. 교집합 타입 - Intersection 타입
 */

let variable: number & string; // number 와 string은 겹치는 부분이 없기 떄문에 never(공집합) 타입으로 선언된다.

type Dog = {
  name: string;
  color: string;
};

type Person = {
  name: string;
  language: string;
};

type Intersection = Dog & Person;

let intersection1: Intersection = {
  // Dog가 가진 name과 color를 가져야하고 Person이 가진 name과 language 속성을 전부 필요로하는 타입. 하나라도 부족하면 에러 발생
  name: '',
  color: '',
  //   language: '', // 주석 처리로 인해 에러 발생
};
