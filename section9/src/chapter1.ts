/**
 * 분산 조건부 타입 예제
 * - T가 number면 string, 아니면 number를 반환
 */

type StringNumberSwitch<T> = T extends number ? string : number;

let a: StringNumberSwitch<number>;
let b: StringNumberSwitch<string>;

/**
 * 조건부 타입 + 유니온 = 분산적으로 동작함
 * 아래는 number | string 각각에 대해 조건부 타입이 적용된 후, 결과를 유니온으로 합침
 */
let c: StringNumberSwitch<number | string>; // let c = string | number
// StringNumberSwitch<number> |
// StringNumberSwitch<string>
// 한 번은 number 한 번은 string으로 처리하고 분리된 결과를 | (유니온)으로 묶어준다
// 그래서 결과는 let c = string | number

/**
 * 3개 유니온도 동일하게 처리됨
 * - boolean → number
 * - number → string
 * - string → number
 * 결과적으로 string | number
 */
let d: StringNumberSwitch<boolean | number | string>;
// 1 단계
// StringNumberSwitch<boolean> |
// StringNumberSwitch<number> |
// StringNumberSwitch<string>

// 2 단계
// number |
// string |
// number

// 결과
// let d = string | number

/**
 * 실용 예제: Exclude<T, U>
 * - T가 U의 하위 타입이면 never, 아니면 T 유지
 * - 유니온 타입에 대해 분산적으로 동작하여 제거 효과 발생
 */
type Exclude<T, U> = T extends U ? never : T;
// 타입 변수 T가 U의 하위라면 never
// T가 U와 관계가 위의 예외 상황이라면 T

type A = Exclude<number | string | boolean, string>;
// 1 단계
// Exclude<number, string> |
// Exclude<string, string> |
// Exclude<boolean, string>

// 2 단계
// number
// never
// boolean

// 결과
// number | never | boolean
// never가 유니온으로 관계가 형성되면 값과 공집합의 합집합이기 때문에 never는 사라지고 나머지 값, number | boolean 이 남는다.

/**
 * 실용 예제: Extract<T, U>
 * - T가 U의 하위 타입이면 T 유지, 아니면 never
 * - 특정 타입만 추출 가능
 */
type Extract<T, U> = T extends U ? T : never;

type B = Extract<number | string | boolean, string>;
// 1 단계
// Extract<number, string>
// Extract<string, string>
// Extract<boolean, string>

// 2 단계
// never
// string
// never

// 결과
// never | string | never
// 마찬가지로 string이 남는다

/**
 * 분산 조건부 타입을 막고 싶다면 배열로 감싸서 조건 적용
 * - T가 유니온이라도 한 번에 비교되어 분산되지 않음
 */
type StringNumberSwitch2<T> = [T] extends [number] ? string : number;

let final: StringNumberSwitch2<number | string>;
// number | string이 extends [ number ]의 거짓이 되어 바로 number 타입이 반환된다.
