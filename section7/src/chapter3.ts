/**
 * ✅ 제네릭 인터페이스
 * - key, value의 타입을 외부에서 유연하게 지정
 */
interface KeyPair<K, V> {
  key: K;
  value: V;
}

// 사용 예시
let keyPair: KeyPair<string, number> = {
  key: 'key',
  value: 0,
};

let keyPair2: KeyPair<boolean, string[]> = {
  key: true,
  value: ['a', 'b', 'c'],
};

/**
 * ✅ 인덱스 시그니처 (key: string → 값: number)
 * - 객체의 key가 유동적일 때 사용
 */
interface NumberMap {
  [key: string]: number;
}

let numberMap1: NumberMap = {
  key: -1231,
  key2: 123123,
};

/**
 * ✅ 제네릭 인덱스 시그니처
 * - 어떤 타입이든 value로 받을 수 있도록 제네릭으로 구현
 */
interface Map<V> {
  [key: string]: V;
}

let stringMap: Map<string> = {
  key: 'hello',
};

let booleanMap: Map<boolean> = {
  key: true,
};

/**
 * ✅ 제네릭 타입 별칭
 * - 인터페이스와 거의 동일한 역할
 */
type Map2<V> = {
  [key: string]: V;
};

let stringMap2: Map2<string> = {
  key: 'hello',
};

/**
 * 기존 방식
 * 인터페이스에서 type값을 분기로 사용자를 구분하는 방식
 */

// interface Student {
//   type: 'student';
//   school: string;
// }

// interface Developer {
//   type: 'developer';
//   skill: string;
// }

// interface User {
//   name: string;
//   profile: Student | Developer;
// }

// function goToSchool(user: User) {
//   if (user.profile.type !== 'student') {
//     console.log('잘 못 오셨습니다');
//     return;
//   }

//   const school = user.profile.school;
//   console.log(`${school}로 등교 완료`);
// }

// const developerUser: User = {
//   name: '김민규',
//   profile: {
//     type: 'developer',
//     skill: 'TypeScript',
//   },
// };

// const studentUser: User = {
//   name: '홍길동',
//   profile: {
//     type: 'student',
//     school: '부산초등학교',
//   },
// };

/**
 * ✅ 제네릭 인터페이스 활용 예시: 유저 관리 시스템
 * - 유저 유형: 학생(Student) / 개발자(Developer)
 */
interface Student {
  type: 'student';
  school: string;
}

interface Developer {
  type: 'developer';
  skill: string;
}

interface User<T> {
  name: string;
  profile: T;
}

function goToSchool(user: User<Student>) {
  if (user.profile.type !== 'student') {
    console.log('잘 못 오셨습니다');
    return;
  }

  const school = user.profile.school;
  console.log(`${school}로 등교 완료`);
}

const developerUser: User<Developer> = {
  name: '김민규',
  profile: {
    type: 'developer',
    skill: 'TypeScript',
  },
};

const studentUser: User<Student> = {
  name: '홍길동',
  profile: {
    type: 'student',
    school: '부산초등학교',
  },
};

// goToSchool(developerUser); // 프로퍼티가 일치하지 않아 사용 불가능

// 연습용 코드
// interface User<V, W> {
//   name: V;
//   age: W;
// }

// interface StudentUser extends User<string, number> {
//   school: '한국초등학교';
// }

// interface DevelopUser<Y, Z> extends User<string, number> {
//   company: {
//     name: Y;
//     location: Z;
//   };
// }
