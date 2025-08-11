// 18. Void와 Never 타입
// 문제:

// 1. void를 반환하는 로그 함수 작성
// 2. never를 반환하는 에러 발생 함수 작성

const returnVoid = (): void => {
  console.log('void 반환');
};

const returnNever = (): never => {
  throw new Error('never는 성공해서 안되는 함수');
};
function returnNever2(): never {
  while (true) {
    console.log('무한 루프로도 가능');
  }
}
