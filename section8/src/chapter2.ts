/**
 * ✅ keyof 연산자
 * - 타입의 "key(속성 이름)"들만 뽑아서 유니온 타입으로 만들어줌
 * - 오직 "타입"에만 사용할 수 있음 (변수에는 ❌)
 */

interface Person {
  name: string;
  age: number;
}

// keyof Person → 'name' | 'age'
function getPropertyKey(person: Person, key: keyof Person) {
  return person[key];
}

const person: Person = {
  name: '김민규',
  age: 26,
};

// 'name'이나 'age'만 key로 전달 가능
getPropertyKey(person, 'name');

// typeof 연산자를 사용하면 객체로부터 타입을 추론할 수 있음
type Person2 = typeof person;

// keyof typeof person → 'name' | 'age'
function getPropertyKey2(person: Person, key: keyof typeof person) {
  return person[key];
}
