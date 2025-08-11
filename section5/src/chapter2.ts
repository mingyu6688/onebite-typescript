/**
 * ✅ 인터페이스 합치기 (Declaration Merging)
 *
 * - 인터페이스는 동일한 이름으로 여러 번 선언할 수 있고,
 *   이 경우 **자동으로 속성이 합쳐진다**
 *
 * - 반면, 타입 별칭(type)은 중복 선언 시 에러가 발생한다
 */

/**
 * ❌ 타입 별칭은 같은 이름으로 두 번 선언하면 에러가 발생함
 */

// type Person = {
//   name: string;
// };

// type Person = {
//   age: number;
// };

/**
 * ✅ 인터페이스는 같은 이름으로 여러 번 선언하면 자동으로 합쳐짐
 */

interface Person {
  name: string;
}

interface Person {
  age: number;
}

// name: number 로 타입이 다르면 에러 발생
// interface Person {
//   name: number;
//   age: number;
// }

/**
 * ✅ 인터페이스 합친 후 상속도 가능
 * - Developer는 합쳐진 Person을 확장함
 */
interface Developer extends Person {
  name: 'hello'; // 리터럴 타입으로 재정의는 가능 (단, 호환돼야 함)
}

// 동일한 인터페이스 명칭으로 선언하는 것은 합쳐진다
const person: Person = {
  name: '',
  age: 27,
};

/**
 * ✅ 실제 사용 예: 모듈 보강 (Module Augmentation)
 *
 * 라이브러리에서 제공한 인터페이스를 내 코드에서 확장하고 싶을 때 사용됨
 */

interface Lib {
  a: number;
  b: number;
}

const lib: Lib = {
  a: 1,
  b: 2,
  // c: 'hello' // ❌ 아직은 c 속성이 없으므로 에러 발생
};

/**
 * ✅ 같은 이름의 인터페이스를 선언해서 속성 추가 (보강)
 */
interface Lib {
  c: string;
}

const lib2: Lib = {
  a: 1,
  b: 2,
  c: 'hello', // 이제는 c 속성이 포함된 Lib 타입으로 사용 가능
};
