/**
 * 첫 번째 사례: 두 값의 위치를 바꿔 반환 (타입도 서로 다를 수 있음)
 */

function swap<T, U>(a: T, b: U) {
  return [b, a]; // 배열로 [두 번째 값, 첫 번째 값] 반환
}

// 호출 시 T = string, U = number 로 추론됨
const [a, b] = swap('1', 2); // a = 2, b = '1'

/**
 * 두 번째 사례: 배열에서 첫 번째 값만 반환
 */

function returnFirstValue<T>(data: T[]) {
  return data[0]; // 배열의 첫 번째 요소 반환
}

let num = returnFirstValue([0, 1, 2]); // T = number → 반환값: number
// 0

let str = returnFirstValue(['hello', 'mynameis']); // T = string → 반환값: string
// "hello"

function returnFirstValue2<T>(data: [T, ...unknown[]]) {
  return data[0]; // T로 추론된 첫 요소를 반환
}

let str2 = returnFirstValue2([1, 'hello', 'mynameis']); // T = number → 반환값: 1

/**
 * 세 번째 사례: length 속성이 있는 타입만 허용 (제네릭 제약 조건 extends)
 */

function getLength<T extends { length: number }>(data: T) {
  return data.length; // data에 length가 반드시 있어야 함
}

let var1 = getLength([1, 2, 3]); //3

let var2 = getLength('12345'); //5

let var3 = getLength({ length: 10 }); //10

// ❌ Error: 숫자에는 length 속성이 없음
// let var4 = getLength(10);
