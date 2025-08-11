/**
 * 자바스크립트의 내장 map 메서드 사용 예
 */

const arr = [1, 2, 3];
const newArr = arr.map((it) => it * 2);
// [2, 4, 6]

/**
 * map 메서드 직접 구현 (타입 안정성 없음)
 * - arr: 배열이지만 unknown으로 지정되어 있음 → 타입 안전성 부족
 */
// function map(arr: unknown, callback: (item: unknown) => unknown) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     result.push(callback(arr[i]));
//   }

//   return result;
// }

// map(arr, (it) => it * 2);

/**
 * 제네릭으로 개선된 map 함수
 * - T: 배열 요소의 타입
 * - 입력과 출력 타입을 일치시켜서 타입 안정성 확보
 */
function map2<T>(arr: T[], callback: (item: T) => T) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i]));
  }

  return result;
}

map2(arr, (it) => it * 2); // number[]
map2(['hi', 'hello'], (it) => it.toUpperCase()); // string[]

/**
 * forEach 사용 예시
 */
const arr2 = [1, 2, 3];
arr2.forEach((it) => console.log(it));

/**
 * 제네릭 기반의 forEach 함수 직접 구현
 * - T: 배열 요소의 타입
 * - 반환값 없음 (void)
 */
function forEach<T>(arr: T[], callback: (item: T) => void) {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i]);
  }
}

// 숫자 배열 출력
forEach(arr2, (it) => {
  console.log(it.toFixed());
});

// 문자열 배열 처리
forEach(['123', '456'], (it) => {
  it;
});
