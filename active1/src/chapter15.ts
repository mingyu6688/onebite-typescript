// 15. 타입 별칭과 인덱스 시그니처
// 문제:

// 1. 타입 별칭으로 Book 정의: title, author
// 2. Book 객체를 여러 개 담은 books 객체 만들기 (id를 키로)
// 3. 특정 id의 책 제목을 출력하는 함수 작성

type Book = {
  title: string;
  author: string;
};

// 먼저 틀렸던 방식
// const books: { id: number; book: Book }{} = {
//   {1; {title: '제목1', author: '작가1'}}
// };

const books: { [id: number]: Book } = {
  1: { title: '제목1', author: '작가1' },
  2: { title: '제목2', author: '작가2' },
};

const printBookTitle = (id: number) => {
  // const findBook = books.find((b) => b.id === id); // 실패한 방식, find는 배열에서만 사용 가능,books는 객체이기 때문에 사용불가
  if (books[id]) console.log(books[id].title);
  else console.log(`id:${id}가 유효하지 않습니다.`);
};

printBookTitle(1);
