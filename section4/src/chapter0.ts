/**
 * 함수 타입 정의
 */

// 함수를 설명하는 가장 좋은 방법
// 어떤 매개변수를 받고, 어떤 결과값을 반환하는지 이야기
// 어떤 [타입의] 매개변수를 받고, 어떤 [타입의] 결과값을 반환하는지 이야기
function jsFunc(a, b) {
  return a + b;
}

// 함수 타입 선언 (명시적 타입 부여)
function tsFunc(a: number, b: number) {
  return a + b;
}

/**
 * 화살표 함수의 타입을 정의하는 방법
 */

const add = (a: number, b: number) => a + b;

/**
 * 함수의 매개변수
 */

function introduce(name = '김민규', age: number, tall?: number) {
  // 선택적 매개변수를 사용하려면 필수적 매개변수의 뒤에 배치해야한다.
  console.log(`name: ${name}`);
  if (typeof tall === 'number') {
    console.log(`tall: ${tall + 10}`);
  }
}

introduce('김민규', 26, 174);
introduce('김민규', 26);

// 나머지 매개변수 (rest parameter)
function getSum(...rest: number[]) {
  let sum = 0;
  rest.forEach((it) => (sum += it));

  return sum;
}

getSum(1, 2, 3);
getSum(1, 2, 3, 4, 5);

// 튜플 형태의 rest parameter
function getSum2(...rest: [number, number, number]) {
  let sum = 0;
  rest.forEach((it) => (sum += it));

  return sum;
}

getSum2(1, 2, 3);
getSum2(1, 2, 3, 4, 5); // 튜플의 길이가 3으로 고정되어 있기 때문에 4개 이상을 전달하면 타입 불일치로 컴파일 에러 발생

// 길이가 다양한 튜플도 가능
// 앞의 2개는 반드시 받고, 그 뒤는 0개 이상 받아도 되는 변형된 튜플 rest parameter
function getSum3(...rest: [number, number, ...number[]]) {
  return rest.reduce((a, b) => a + b, 0);
}

getSum3(1, 2); // OK
getSum3(1, 2, 3, 4, 5); // OK
