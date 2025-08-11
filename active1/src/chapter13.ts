// 13. 배열과 튜플
// 문제:

// 1. 문자열만 담긴 배열 선언
// 2. 숫자만 담긴 배열 선언
// 3. [이름, 나이] 형태의 튜플 배열 선언
// 4. 튜플을 받아 첫 번째 요소만 출력하는 함수 작성

let array1: string[];
let array2: number[];
let array3: [string, number][];

const func = (array: [string, number]) => {
  console.log(array[0]);
};

func(['김민규', 26]);
