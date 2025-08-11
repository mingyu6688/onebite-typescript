/**
 * ✅ 맵드 타입(Mapped Type)
 * - 기존 타입의 key를 반복하여 새로운 타입을 "자동 생성"하는 타입 문법
 * - 변수에서는 쓸 수 없고, 타입에서만 사용 가능
 */

// 원본 타입 정의
interface User {
  id: number;
  name: string;
  age: number;
}

// ✅ 한 명의 유저 정보를 조회하는 함수
function fetchUser(): User {
  // ... 기능
  return {
    id: 1,
    name: '김민규',
    age: 27,
  };
}

// ✅ 기존 User 타입은 모든 속성이 필수
function updateUser(user: User) {
  // 전체 속성을 모두 전달해야 함
}

updateUser({
  id: 1,
  name: '김민규',
  age: 25,
});

// ❗ 일부만 수정하고 싶은 경우엔 어려움
// 그래서 아래처럼 선택적 속성을 수동으로 따로 만듦
interface PartialUser {
  id?: number;
  name?: string;
  age?: number;
}

// ✅ 선택적 속성으로 만든 수정 함수
function updateUser2(user: PartialUser) {
  // 일부만 넘겨도 동작
}

updateUser2({
  age: 25, // OK
  // id, name 생략 가능
});

/**
 * ❗ 그러나 PartialUser는 원본 User와 구조가 중복됨
 * - 유지보수 어렵고, 매번 수정 시 같이 고쳐야 함
 * - 이때 사용하는 게 "맵드 타입"
 */
type PartialUser2 = {
  [key in 'id' | 'name' | 'age']?: User[key];
  // 왼쪽: key를 순회하면서
  // 오른쪽: 각 key의 타입을 User로부터 그대로 가져옴
  // ?: 선택적 속성으로 만듦
};

// ✅ 위와 동일한 목적이지만 더 유지보수에 강함

/**
 * ✅ 모든 속성을 boolean으로 바꾸기
 */
type BooleanUser = {
  [key in keyof User]: boolean;
  // keyof User → 'id' | 'name' | 'age'
  // → 모든 필드를 boolean 타입으로 고정
};

/**
 * ✅ 모든 속성을 읽기 전용(readonly)으로 만들기
 */
type ReadonlyUser = {
  readonly [key in keyof User]: User[key];
};

function fetchUser2(): ReadonlyUser {
  return {
    id: 1,
    name: '김민규',
    age: 27,
  };
  // id, name, age는 모두 readonly → 이후 수정 불가
}

/**
 * ✅ 모든 속성을 읽기 전용 + 선택적으로 만듦
 */
type ReadonlyPartialUser = {
  readonly [K in keyof User]?: User[K];
};