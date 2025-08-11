/**
 * 타입 단언
 */

type Person = {
  name: string;
  age: number;
};

let person = {} as Person; // 프로그래머가 직접 as로 타입을 단언, Person 타입으로 추론
person.name = '김민규';
person.age = 27;

type Dog = {
  name: string;
  color: string;
};

let dog = {
  name: '돌돌이',
  color: 'brown',
  breed: '진도', // 초과 프로퍼티 검사가 발동해 허용하지 않는다.
} as Dog; // Dog 타입으로 단언 및 추론

/**
 * 타입 단언의 규칙
 * 값 as 단언 <- 단언식
 * A as B
 * A가 B의 슈퍼타입이거나
 * A가 B의 서브타입이어야 함
 * - 결론 - 단언은 A와 B 사이에 교집합(겹치는 부분)이 있어야 사용할 수 있다
 */

let num1 = 10 as never; // 10은 number 타입, A가 B의 슈퍼타입
let num2 = 10 as unknown; // A가 B의 서브타입

// let num3 = 10 as string; // 10은 number 타입, A와 B는 교집합이 없어 에러가 발생
let num4 = 10 as unknown as string; // 10을 unknown 타입으로 먼저 단언 -> unknown 타입은 string과의 교집합이 있어 단언이 가능.
// 하지만 좋은 방법이 아니다 타입 스크립트의 장점이 없어지기 때문

/**
 * const 단언
 */

let num5 = 10 as const;

let cat = {
  name: '야옹이',
  color: 'yellow',
} as const;

// 모든 property(속성)을 readonly 즉 읽기 전용으로 단언할 수 있다

/**
 * Non Null 단언
 */

type Post = {
  title: string;
  author?: string;
};

let post: Post = {
  title: '게시글1',
  author: '김민규',
};

// const len: number = post.author?.length; // 물음표는 옵셔널 체이닝으로 값이 있다면 length를 값으로 사용하는 것 값이 없다면 undefined로 적용되어 에러발생
const len2: number = post.author!.length; // 느낌표는 이 값이 무조건 null이 아닐거라고 타입스크립트에 강조하는 기능
