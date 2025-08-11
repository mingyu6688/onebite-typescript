/**
 * 타입 좁히기
 * 조건문 등을 이용해 넓은 타입에서 좁은 타입으로
 * 타입을 상황에 따라 좁히는 방법을 이야기
 */

// value => number : toFixed
// value => string : toUpperCase
function func(value: number | string) {
  switch (typeof value) {
    case 'number':
      console.log(value.toFixed());
      break;
    case 'string':
      console.log(value.toUpperCase());
      break;
    default:
      console.log('값의 타입이 number 또는 string이 아닙니다.');
      break;
  }
}

func('hello');
func(10);
// 타입 스크립트는 조건 분기(타입 가드 라고도 함)에서 타입을 특정할 수 있다면 특정된 타입으로 좁혀서 인식한다.
// switch 문 뿐만이 아니라 if에서도 사용 가능

type Person = {
  name: string;
  age: number;
};

// value => number: toFixed
// value => string: toUpperCase
// vlaue => Date : getTime
// value => Person: name
function func2(value: number | string | Date | null | Person) {
  if (typeof value === 'number') {
    console.log(value.toFixed());
  } else if (typeof value === 'string') {
    console.log(value.toUpperCase());
  } else if (value instanceof Date) {
    // Date는 자바스크립트의 내장 클래스라서 instanceof의 뒤에 올 수 있다.
    console.log(value.getTime());
  }
  // else if (value instanceof Person) {
  //   // Person은 타입(형식)이지 클래스(실제 생성자)가 아니므로 instanceof로 체크할 수 없다.
  // }
  // else if ("age" in value) { // in 연산자 뒤에는 null이 오면 안된다.
  // }
  else if (value === null) {
    console.log('값이 null입니다.');
  } else if (value && 'age' in value) {
    // value && 라는 And 연산자를 통해 value가 있다는 걸 타입스크립트에 알려줘 null 이 아니라는 걸 확인(null 체크)해야 in 연산자를 사용할 수 있다.
    console.log(`${value.name}은 ${value.age}살 입니다`);
  }
}
