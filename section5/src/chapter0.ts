/**
 * 인터페이스
 *
 * - 타입 별칭(type)과 유사하게 객체의 타입을 정의하는 문법
 * - 클래스 설계, 구조화된 객체의 타입 정의에 자주 사용됨
 */

// person 객체의 타입을 interface로 정의
interface Person {
  name: string;
  age: number;
}

// 인터페이스를 타입 주석처럼 사용해 객체를 안전하게 정의
const person: Person = {
  name: '김민규',
  age: 26,
};

// 인터페이스는 타입 별칭(type)과 기능은 유사하지만, 문법적으로는 다르다
// 또한 확장성(extends) 측면에서 interface가 더 자주 쓰임

/**
 * 인터페이스 세부 기능 예시
 */
interface Person2 {
  readonly name: string;
  age?: number; // 옵셔널 변수 선언
  sayHi: () => void; // 메서드 선언
  //   sayHi: (a: number, b: number) => void; // 화살표 함수로는 함수 오버로드가 불가능하다

  sayHi2(): void; // 호출 시그니쳐
  sayHi2(a: number, b: number): void; // 호출 시그니쳐로는 함수 오버로드가 가능하다
}

const person2: Person2 = {
  name: '김민규',
  sayHi: function () {
    console.log('Hi');
  },
  sayHi2: function (a?: number, b?: number) {
    console.log(`Hi ${a}, ${b}`);
  },
};

// person2.name = '고길동'; // 읽기 전용 속성이므로 'name'에 할당할 수 없다

/**
 * 함수 타입을 타입 별칭으로 정의할 수도 있음
 * - () => void 형태의 호출 시그니처를 가진 함수 타입 정의
 */
type Func = {
  (): void;
};

const func: Func = () => {}; // 함수 타입으로 사용할 경우에는 이름이 없어도 됨

person2.sayHi();
person2.sayHi2(1, 2);

/**
 * 인터페이스 vs 타입 별칭 차이
 * - 대부분의 기능은 유사하지만, 타입 별칭은 유니언 | 교차 & 등을 지원함
 */

// 유니온 (|) vs 교차 (&) 타입
type Type1 = number | string | Person2; // → 이거나 저거나 중 하나
type Type2 = number & string & Person2; // → 전부 만족해야 함 → 불가능한 타입 → never

// 인터페이스에서는 유니언/교차를 직접 쓸 수 없다
// interface Person3 {
//   name: string;
//   age: number;
// } | number // 문법 오류

// 인터페이스로 만든 타입을 유니온(Union) 또는 교차(Intersection)으로 이용해야 한다면 타입 별칭과 함께 사용하거나 타입 주석에서 직접 사용
interface Person4 {
  name: string;
  age: number;
}

// 타입 주석에서 유니온 형태로 사용
const person3: Person4 | number = {
  name: '김민규',
  age: 26,
};
