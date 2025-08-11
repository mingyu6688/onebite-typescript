// 17. Any와 Unknown 타입
// 문제:

// 1. any 타입으로 선언한 값에 숫자, 문자열 등 할당해보기
// 2. unknown 타입으로 받은 값을 안전하게 처리하는 함수 작성

let exam1: any = 1;
let exam2: any = 'string';

const func = (input: unknown) => {
  if (typeof input === 'string') {
    console.log(`${typeof input}타입`);
  } else if (typeof input === 'number') {
    console.log(`${typeof input}타입`);
  } else {
    console.log(`${typeof input}타입`);
  }
};

func([1]);
