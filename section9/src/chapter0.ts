/**
 * 조건부 타입
 */

type A = number extends string ? string : number;
// number는 string을 확장하지 않으므로 false 분기인 number가 결과가 된다.

type ObjA = {
  a: number;
};

type ObjB = {
  a: number;
  b: number;
};

type B = ObjB extends ObjA ? number : string;
// ObjB는 ObjA를 확장하므로(true) number가 결과 타입이 된다.
// 즉, ObjB는 ObjA의 모든 속성을 가지고 있다면 확장으로 간주된다.

/**
 * 제네릭과 조건부 타입
 */
type StringNumberSwitch<T> = T extends number ? string : number;

let varA: StringNumberSwitch<number>; // string
let varB: StringNumberSwitch<string>; // number

/**
 * 문자열 공백 제거 함수 예제
 */
function removeSpaces(text: string) {
  return text.replaceAll(' ', '');
}

let result = removeSpaces('hi im kimmingyu');
result.toUpperCase(); // 정상 동작

// 만약 result에 undefined와 null이 들어올 수 있다고 바꿔본다면
function removeSpaces2(text: string | undefined | null) {
  if (typeof text === 'string') {
    return text.replaceAll(' ', '');
  } else {
    return undefined;
  }
}

let result2 = removeSpaces2('hi im kimmingyu');
result2?.toUpperCase(); // 옵셔널 체이닝 필요

// undefined와 null이 string 메서드를 사용할 수 없어 타입 체크가 필요

/**
 * 제네릭과 조건부 타입을 사용한 removeSpaces3 함수
 */
function removeSpaces3<T>(text: T): T extends string ? string : undefined {
  if (typeof text === 'string') {
    // 타입 단언 필요 → 실제론 unsafe
    return text.replaceAll(' ', '') as any;
    // T extends를 사용하면 어쩔 수 없이 as any로 단언해야한다 하지만 이러면 아쉽기 때문에
    // 오버로드 시그니쳐 사용해 개선이 가능하다
  } else {
    return undefined as any;
  }
}

let result3 = removeSpaces3('hi im kimmingyu'); // string으로 추론된다
result3.toUpperCase(); // 정상 작동

let result4 = removeSpaces3(undefined); // 타입은 undefined

/**
 * 오버로드 시그니처를 사용한 안전한 방식
 */
// 오버로드 시그니처 선언
function removeSpaces4<T>(text: T): T extends string ? string : undefined; // 오버로드 시그니쳐에서 사전 검사 후

// 실제 구현부
function removeSpaces4(text: any) {
  if (typeof text === 'string') {
    return text.replaceAll(' ', '');
  } else {
    return undefined;
  }
}

// 사용 예시
let result5 = removeSpaces4('hi im kimmingyu'); // string
let result6 = removeSpaces4(null); // undefined

console.log(result5);
console.log(result6);
