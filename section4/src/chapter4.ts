/**
 * 사용자 정의 타입 가드
 *
 * 유니온 타입을 정확한 서브타입으로 좁히기 위한 함수
 * - TypeScript에게 "이 조건을 만족하면 이 값은 특정 타입이야"라고 **컴파일 타임에 보장**해주는 함수
 *
 * 문법 형식:
 *   function is타입명(value: 전체타입): value is 구체타입 {
 *     return 판별조건;
 *   }
 *
 * ex)
 *   function isDog(animal: Animal): animal is Dog
 *   → 이 함수가 true를 반환하면, animal은 Dog 타입임을 확신할 수 있다.
 */

// Dog, Cat 타입 정의
type Dog = {
  name: string;
  isBark: boolean;
};

type Cat = {
  name: string;
  isScratch: boolean;
};

// Animal 타입은 둘 중 하나
type Animal = Dog | Cat;

/**
 * 사용자 정의 타입가드: isDog
 * Animal이 실제로 Dog인지 판별하는 함수
 */
function isDog(animal: Animal): animal is Dog {
  return (animal as Dog).isBark !== undefined;
}

/**
 * 사용자 정의 타입가드: isCat
 * Animal이 실제로 Cat인지 판별하는 함수
 */
function isCat(animal: Animal): animal is Cat {
  return (animal as Cat).isScratch !== undefined;
}

/**
 * 타입 가드 없이 'in' 연산자로 타입 좁히기
 * - 작동은 하지만, TypeScript가 명확하게 타입을 좁혀주지는 않을 수도 있음
 */
function warning(animal: Animal) {
  if ('isBark' in animal) {
    // 강쥐
    animal;
  } else if ('isScratch' in animal) {
    // 걍이
    animal;
  }
}

/**
 * 타입 가드를 활용한 더 명확한 좁히기
 * - 조건식 안에서 타입이 완전히 좁혀짐
 */
function warning2(animal: Animal) {
  if (isDog(animal)) {
    // 여기는 Dog 타입으로 확정됨
    animal;
  } else if (isCat(animal)) {
    // 여기는 Cat 타입으로 확정됨
    animal;
  }
}

// ---------------------------
// ✅ 실전 패턴: API 응답 처리 등에서 자주 사용
// ---------------------------

// 서버 응답 타입 정의
type SuccessResponse = { status: 'ok'; data: any };
type ErrorResponse = { status: 'error'; message: string };
type Response = SuccessResponse | ErrorResponse;

/**
 * ✅ 사용자 정의 타입가드: isSuccess
 * - Response가 SuccessResponse 타입인지 확인하는 함수
 * - res.status가 'ok'이면 성공으로 간주
 */
function isSuccess(res: Response): res is SuccessResponse {
  return res.status === 'ok';
}

/**
 * ✅ 타입가드를 활용한 응답 처리 로직
 * - 성공 응답이면 res.data 사용
 * - 실패 응답이면 res.message 사용
 */
function handleResponse(res: Response) {
  if (isSuccess(res)) {
    res.data; // ✅ 타입스크립트가 Success로 좁혀줌
    console.log('✅ 성공:', res.data);
    return res;
  } else {
    res.message;
    console.log('❌ 실패:', res.message);
    return res;
  }
}

// ---------------------------
// ✅ 테스트 예시
// ---------------------------

// 성공 응답 예시 객체
const successRes: Response = {
  status: 'ok',
  data: {
    userId: 1,
    name: '김민규',
  },
};

// 실패 응답 예시 객체
const failRes: Response = {
  status: 'error',
  message: '로그인 정보가 올바르지 않습니다.',
};

// 테스트 실행
console.log(handleResponse(successRes));
// 출력: ✅ 성공: { userId: 1, name: '김민규' }

console.log(handleResponse(failRes));
// 출력: ❌ 실패: 로그인 정보가 올바르지 않습니다.
