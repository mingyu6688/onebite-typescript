/**
 * Partial<T>
 * -> 부분적인, 일부분의
 * -> 특정 객체 타입의 모든 프로퍼티를 선택적 프로퍼티로 바꿔주는 타입
 */

interface Post {
  title: string;
  tags: string[];
  content: string;
  thumbnailURL?: string;
}

// type Partial<T> = {
//   [key in keyof T]?: T[key];
// };

// 임시 저장된 데이터를 예시로
const draft: Partial<Post> = {
  // 바로 타입을 Post로 선언하면 에러 발생, 하지만 Partial을 사용하면 모든 프로퍼티를 선택적 프로퍼티(?)로 바꿔주게 된다.
  title: '제목 나중에 짓기',
  content: '초안...',
};

/**
 * Required<T>
 * -> 필수의, 필수적인
 * -> 특정 객체 타입의 모든 프로퍼티를 필수 프로퍼티로 바꿔주는 타입
 */

// type Required<T> = {
//   [key in keyof T]-?: T[key];
// };

const withThumbnailPost: Required<Post> = {
  title: '한입 타스 후기',
  tags: ['ts'],
  content: '',
  thumbnailURL: 'https://...', // 선택적 프로퍼티이지만 Required 타입으로 필수 프로퍼티가 되었다
};

/**
 * Readonly<T>
 * -> 읽기전용 수정불가
 * -> 특정 객체 타입에서 모든 프로퍼티를 읽기 전용 프로퍼티로 바꿔주는 타입
 */

type Readonly<T> = {
  readonly [key in keyof T]: T[key];
};

const readOnlyPost: Readonly<Post> = {
  title: '보호된 게시글입니다.',
  tags: [],
  content: '',
};

// readOnlyPost.content = ''; // 읽기전용은 객체의 값을 변경할 수 없어 에러 발생
