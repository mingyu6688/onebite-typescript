/**
 * 기본 타입간의 호환성
 */

let num1: number = 10;
let num2: 10 = 10;

num1 = num2; // 업 캐스팅 : 계층도 하위의 리터럴 10을 계층도 상위인 number 타입 변수에 사용

/**
 * 객체 타입간의 호환성
 * -> 어떤 객체 타입을 다른 객체 타입으로 취급해도 괜찮은가?
 */

type Animal = {
  name: string;
  color: string;
};

type Dog = {
  name: string;
  color: string;
  breed: string;
};

let animal: Animal = {
  name: '기린',
  color: 'yellow',
};

let dog: Dog = {
  name: '돌돌이',
  color: 'brown',
  breed: '진도',
};

animal = dog; // animal은 자신보다 하위(작은) 타입인 dog를 사용할 수 있다.
// dog = animal; // dog는 자신보다 상위(큰) 타입인 animal을 사용할 수 없다.

// 객체는 property(속성) 구조적 타입 시스템
// 객체의 속성이 적을 수록 상위 타입
// 추가 property(속성)이 많을 수록 하위 타입

type ProgrammingBook = {
  name: string;
  price: number;
  skill: string;
};

let book: Book;
let programmingBook: ProgrammingBook = {
  name: '타입스크립트 교육',
  price: 33000,
  skill: 'TypeScript',
};

book = programmingBook;
// programmingBook = book; // 에러 발생, programmingBook이 가진 property(속성) 중 skill에 대한 타입 정보를 상위 타입인 book에 존재하지 않아서 생기는 문제

/**
 * 초과 프로퍼티 검사
 */
type Book = {
  name: string;
  price: number;
};

let book2: Book = {
  name: '타입스크립트',
  price: 33000,
  // skill: 'TypeScript', // 에러 발생
};
// 객체 타입의 변수를 초기화할 때는 객체 타입에 정의된 프로퍼티만 넣을 수 있다.
// 객체 리터럴을 전달하면 초과 프로퍼티 검사에 의해 에러가 발생

let book3: Book = programmingBook;

function func(book: Book) {
  func({
    name: '타입스크립트',
    price: 33000,
    // skill: 'TypeScript',
  });
}

func(programmingBook);
// 변수에 값을 저장해두었다가 인수로 변수를 전달해야 에러가 발생하지 않음
