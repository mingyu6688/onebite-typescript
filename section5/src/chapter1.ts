/**
 * ✅ 인터페이스의 확장 (interface extends)
 *
 * - 여러 타입에서 반복되는 속성(name, age 등)을 상속받아 중복 제거 가능
 * - 타입 간 계층 구조를 만들 수 있음 (객체 지향 스타일)
 * - extends 키워드를 사용해 다른 인터페이스의 속성을 물려받을 수 있음
 */

// 중복이 많은 비효율적인 방식
// interface Animal {
//   name: string;
//   age: number;
// }

// interface Dog {
//   name: string;
//   age: number;
//   isBark: boolean;
// }

// interface Cat {
//   name: string;
//   age: number;
//   isScratch: boolean;
// }

// interface Chicken {
//   name: string;
//   age: number;
//   isFly: boolean;
// }

/**
 * ✅ 공통 속성을 갖는 상위 인터페이스 정의
 */
interface Animal {
  name: string;
  age: number;
}

/**
 * ✅ Dog는 Animal을 확장하여 isBark 속성을 추가
 * - Animal의 name, age 속성을 그대로 사용할 수 있음
 */
interface Dog extends Animal {
  isBark: boolean;
}

// 실제 Dog 객체 정의 (name, age는 Animal로부터 상속받은 속성)
const dog: Dog = {
  name: '',
  age: 5,
  isBark: true,
};

/**
 * ✅ Cat도 Animal을 확장하여 isScratch 속성만 추가
 * - 만약 Animal에서 정의한 속성(name, age)을 다른 타입으로 재정의하려 하면 에러 발생
 */
interface Cat extends Animal {
  //   name: 'hello'; // ✅ 리터럴 재정의는 허용되지만 실전에서는 주의
  //   age: string; // ❌ 타입이 다르면 에러 발생
  isScratch: boolean;
}

interface Chicken extends Animal {
  isFly: boolean;
}

/**
 * ✅ 여러 인터페이스를 동시에 상속받는 것도 가능 (다중 상속)
 * - Dog와 Cat의 모든 속성을 상속받음
 */
interface DogCat extends Dog, Cat {
  name: string; // Animal → Dog, Cat을 통해 상속됨
  age: number;
  isBark: boolean;
  isScratch: boolean;
}

// 실제 DogCat 객체 정의
const dogCat: DogCat = {
  name: '개냥이',
  age: 3,
  isBark: true,
  isScratch: true,
};
