/**
 * 제네릭
 * - 일반적이고 범용적인 타입을 정의할 수 있는 문법
 * - 함수나 클래스에서 다양한 타입에 재사용할 수 있도록 해줌
 */

// string 타입만 받는 함수 → 다른 타입은 에러
function func(value: string) {
  return value;
}

// value의 type이 string이면 아래 두 함수는 에러가 발생한다.
// func(10); // ❌ 에러
// func(true); // ❌ 에러

// any 타입을 쓰면 모든 타입 허용되지만 타입 안전성이 사라짐
function func2(value: any) {
  return value;
}

let num2 = func2(10); // 타입 추론: any
num2.toUpperCase(); // ❗ 런타임 에러 발생 가능 (number에 toUpperCase 없음)

let bool2 = func2(true);
let str2 = func2('string');

// unknown은 타입을 모른다고 명시적으로 선언 → 사용할 때 타입 체크 필요
function func3(value: unknown) {
  return value;
}

let num3 = func3(10);
// num3.toUpperCase(); // ❌ 타입 확인 없이 사용 불가

if (typeof num3 === 'number') {
  num3.toFixed(); // ✅ 타입 가드 후에는 안전하게 사용 가능
}

let bool3 = func3(true);
let str3 = func3('string');

// 🔹 제네릭 함수: 매개변수의 타입에 따라 반환 타입도 동적으로 결정됨
function func4<T>(value: T): T {
  return value;
}

// 호출 시 타입이 자동 추론됨
let num4 = func4(10); // T = number
let bool4 = func4(true); // T = boolean
let str4 = func4('string'); // T = string
// 자바스크립트의 변수처럼 상황에 따라 다양한 변수 타입을 담을 수 있는 것
// 제네릭 함수의 타입은 함수를 호출했을 때 매개변수의 타입과 결과의 타입을 일치시킨다.

// 배열 예시
let arr4 = func4([1, 2, 3]); // T = number []

// 튜플 타입으로 명시할 수도 있음
let arr4_tuple1 = func4([1, 2, 3]) as [number, number, number]; // 타입 단언(as) 사용
let arr4_tuple2 = func4<[number, number, number]>([1, 2, 3]); // 제네릭(<>) 명시
