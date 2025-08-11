/**
 * ✅ 함수 오버로딩 (Function Overloading)
 *
 * → **하나의 함수 이름에 대해 여러 타입의 매개변수나 개수를 허용**하는 문법
 * → 실제 구현은 하나지만, 여러 개의 함수 선언(시그니처)을 제공할 수 있음
 *
 * 예시 조건:
 * - 함수 이름은 func
 * - 모든 매개변수 타입은 number
 * - 매개변수가 1개면: 그 숫자에 20을 곱해서 출력
 * - 매개변수가 3개면: 그 숫자들을 모두 더해서 출력
 *
 * ✅ 오버로드 시그니처 (함수 선언부만 작성)
 * → TypeScript가 어떤 방식으로 호출되는지를 인식하게 함
 */

function func(a: number): void; // (1개 받을 때)
function func(a: number, b: number, c: number): void; // (3개 받을 때)

// function func() {}

// func(); // 에러
func(1); // 1개 → OK
// func(1, 2); // 에러 (2개는 선언한 적 없음)
func(1, 2, 3); // 3개 → OK

/**
 * ✅ 실제 구현부 (오버로드 구현부)
 * → 반드시 **하나만 작성 가능**
 * → 가능한 모든 오버로드 케이스를 처리할 수 있어야 함
 *
 * 💡 구현 시 매개변수를 optional(?) 처리하거나, 타입 검사(typeof)로 분기해야 함
 */
function func(a: number, b?: number, c?: number) {
  if (typeof b === 'number' && typeof c === 'number') {
    console.log(a + b + c);
  } else {
    console.log(a * 20);
  }
}

/**
 * ✅ 오버로딩 정리 핵심
 * - 오버로드 선언 여러 개 (Overload Signatures)
 * - 구현부는 단 하나 (Implementation Signature)
 * - 분기 처리는 if + typeof 또는 optional(?)로
 * - 호출은 반드시 선언된 시그니처 중 하나여야 함
 */
