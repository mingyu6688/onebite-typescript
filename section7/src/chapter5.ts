/**
 * ✅ 프로미스와 제네릭
 * - Promise<T>는 "T 타입의 값을 미래에 반환하겠다"는 뜻
 */

const promise = new Promise<number>((resolve, reject) => {
  setTimeout(() => {
    resolve(20); // 성공 시 number 타입 값 반환
    reject('~~ 때문에 실패'); // 실패 시 값 (타입은 추론 안 됨)
  }, 3000);
});

// 성공 처리
promise.then((response) => {
  // response는 number 타입으로 추론됨 (T = number)
  console.log(response * 10);
});

// 실패 처리
promise.catch((err) => {
  // reject에 전달된 값은 타입 추론이 안 되므로 unknown
  if (typeof err === 'string') {
    console.log(err); // 타입 가드 사용 시 안전하게 처리 가능
  }
});

/**
 * ✅ Promise를 반환하는 함수의 타입 정의
 * - 비동기 작업에서 반환되는 데이터의 타입을 명확히 지정 가능
 */
interface Post {
  id: number;
  title: string;
  content: string;
}

function fetchPost(): Promise<Post> {
  return new Promise<Post>((resolve, reject) => {
    setTimeout(() => {
      resolve({
        id: 1,
        title: '게시글 제목',
        content: '게시글 컨텐츠',
      });
    });
  });
}

const postRequest = fetchPost();

postRequest.then((post) => {
  post.id; // T = Post → 타입 안전하게 접근 가능
});
