// 12. 원시타입과 리터럴타입
// 문제: 아래 요구사항을 만족하는 코드를 작성하세요.

// 1. '남성' | '여성' | '기타' 중 하나만 입력 가능한 gender 변수를 선언
// 2. 값이 100, 200, 300 중 하나일 수 있는 포인트(point) 변수를 선언
// 3. 특정 문자열 리터럴 타입으로만 동작하는 함수 만들기
let gender: '남성' | '여성' | '기타';
let point: 100 | 200 | 300;
const literalFunc = (inputData: 'super' | 'bat' | 'man') => {
  console.log(`당신이 입력한 문자열은 《${inputData}》입니다`);
};

literalFunc('super');
