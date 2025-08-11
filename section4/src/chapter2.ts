/**
 * 함수 타입의 호환성
 * 특정 함수 타입을 다른 함수 타입으로 취급해도 괜찮은가를 판단
 * 1. 반환값의 타입이 호환되는가
 * 2. 매개변수의 타입이 호환되는가
 */

// 기준1. 반환값이 호환되는가

/**
 * 반환값(Return Type)의 호환성
 * "더 구체적인 값 → 더 넓은 값"은 허용된다.
 * 반대로 "더 넓은 값 → 더 구체적인 값"은 불허 (안전하지 않기 때문)
 */
type A = () => number;
type B = () => 10;

let a: A = () => 10;
let b: B = () => 10;

a = b; // number 타입은 10 리터럴 타입을 사용할 수 있다.
// b = a; // 10 리터럴 타입은 number 타입을 사용할 수 없다.

// 기준2. 매개변수가 호환되는가
// 2-1. 매개변수의 개수가 같을 때

/**
 * 매개변수(Parameter Type)의 호환성
 * 원칙은 함수 매개변수는 역방향(contravariant) 이어야 안전함
 * 간단히 말해 "더 구체적인 매개변수 → 더 일반적인 매개변수로는 허용된다"
 */

type C = (value: number) => void;
type D = (value: 10) => void;

let c: C = (value) => {};
let d: D = (value) => {};

c = d; // 매개변수의 타입에서는 다운캐스팅이 허용되고 오히려 업캐스팅이 허용되지 않는다.
d = c; // 더 상위 타입은 매개변수를 더 적게 가지고 있기 때문에 하위 타입의 더 많은 매개변수를 처리할 프로퍼티가 없어 에러가 발생한다

type Animal = {
  name: string;
};

type Dog = {
  name: string;
  color: string;
};

let animalFunc = (animal: Animal) => {
  console.log(animal.name);
};

let dogFunc = (dog: Dog) => {
  console.log(dog.name);
  console.log(dog.color);
};

animalFunc = dogFunc;
dogFunc = animalFunc;

let testFunc = (animal: Animal) => {
  console.log(animal.name);
  console.log(animal.color); // Animal 타입에는 color가 없음. 타입 안전성을 해침
};

let testFunc2 = (dog: Dog) => {
  console.log(dog.name);
};

// 2-2. 매개변수의 개수가 다를 때

type Func1 = (a: number, b: number) => void;
type Func2 = (a: number) => void;

let func1: Func1 = (a, b) => {};
let func2: Func2 = (a) => {};

func1 = func2; // OK (두 번째 인수는 무시됨)
func2 = func1; // 에러
