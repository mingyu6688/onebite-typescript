/**
 * ✅ 인덱스드 엑세스 타입 (Indexed Access Type)
 * - 기존 타입 정의에서 특정 속성의 타입만 뽑아오는 문법
 */
interface Post {
  title: string;
  content: string;
  author: {
    id: number;
    name: string;
    age: number;
  };
}

// 변수는 인덱스드 엑세스 타입에서 사용 불가능
const key = 'author';

// author 속성의 타입만 추출해서 재사용
function printAuthorInfo(author: Post['author']) {
  // Post['author'] → { id: number; name: string; age: number; }
  // author 객체의 하위 id를 가져오려면 Post['author']['id'] 이런 식으로 중첩 대괄호를 써서 가져올 수 있다.
  console.log(`${author.name}-${author.id}`);
}

const post: Post = {
  title: '게시글 제목',
  content: '게시글 본문',
  author: {
    id: 1,
    name: '김민규',
    age: 26,
  },
};

printAuthorInfo(post.author);

/**
 * ✅ 배열 타입에서 요소 타입 추출
 * - 인터페이스는 배열보다 객체 선언에 특화되어 있기 때문에
 *   배열을 다루려면 인덱스드 엑세스 타입이 유용하다
 */
// type PostList = {
//   title: string;
//   content: string;
//   author: {
//     id: number;
//     name: string;
//     age: number;
//   };
// }[];

// Post 객체 배열 타입 정의
type PostList = Post[];

// 배열의 요소 타입만 추출
const post2: PostList[number] = {
  title: '게시글 제목',
  content: '게시글 본문',
  author: {
    id: 1,
    name: '김민규',
    age: 26,
  },
};

/**
 * ✅ 튜플(Tuple) 타입에서 특정 위치의 타입 추출
 */
type Tup = [number, string, boolean];

type Tup0 = Tup[0];

type Tup1 = Tup[1];

type Tup2 = Tup[2];

// 존재하지 않는 인덱스를 추출하면 에러
// type Tup3 = Tup[3]; // ❌ Error

// ✅ 유니온 타입: Tup 안에 있는 모든 타입을 조합
type TupNum = Tup[number]; // number | string | boolean
