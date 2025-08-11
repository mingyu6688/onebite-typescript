// 14. 객체
// 문제:

// 1. name, age를 가지는 객체 타입 정의
// 2. 위 타입을 기반으로 유저 배열 만들기
// 3. 특정 유저의 나이를 출력하는 함수 만들기

type User = {
  name: string;
  age: number;
};

let user: User[] = [
  { name: 'user1', age: 5 },
  { name: 'user2', age: 6 },
];

const findAgeByName = (name: string): void => {
  //   for (let u of user) {
  //     if (u.name === name) {
  //       console.log(`${u.name}의 나이는 ${u.age}입니다.`);
  //       return;
  //     }
  //   }

  //   console.log(`입력한 이름 ${name}이 정보에 존재하지 않습니다.`);
  //   return;

  const findUser = user.find((u) => u.name === name);
  if (findUser) console.log(`${name}의 나이는 ${findUser.age}입니다.`);
  else console.log(`입력한 이름 ${name}이 정보에 존재하지 않음`);
};

findAgeByName('user3');
