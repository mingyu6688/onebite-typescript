/**
 * 서로소 유니온 타입
 * 교집합이 없는 타입들로만 만든 유니온 타입을 말함
 * 실제로 tag를 붙여 객체들을 완전히 구별해줄 수 있는 기능이기 때문에 태그드 유니온이라고도 말함.
 *
 * ex) string, number 타입은 교집합이 존재하지 않는다, 이를 수학에선 서로소 관계에 있다고 정의된다.
 * string | number <- 이걸 서로소 유니온 타입이라고 함
 */

type Admin = {
  name: string;
  kickCount: number;
};

type Member = {
  name: string;
  point: number;
};

type Guest = {
  name: string;
  visitCount: number;
};

type User = Admin | Member | Guest;

// in 연산자를 활용한 타입 가드로 3개 유형의 유저 타입을 좁힐 수 있다.
function login(user: User) {
  if ('kickCount' in user) {
    // kickCount 프로퍼티를 가진건 Admin 타입
    user; // Admin 타입
    console.log(`${user.name}님 현재까지 ${user.kickCount}명 강퇴했습니다.`);
  } else if ('point' in user) {
    user; // Member 타입
    console.log(`${user.name}님 현재까지 ${user.point}점 모았습니다.`);
  } else {
    user; // Guest 타입
    console.log(`${user.name}님 현재까지 ${user.visitCount}번 방문하셨습니다.`);
  }
}

// 단점은 코드 작성자가 아닌 다른 사람이 봤을 때 만약 주석이 없다면 어떻게 분기가 나눠지는지 직관적으로 알기 힘들다는 것이다.
// 이런 경우 서로소 유니온을 활용하면 좋다

type Admin2 = {
  tag: 'ADMIN';
  name: string;
  kickCount: number;
};

type Member2 = {
  tag: 'MEMBER';
  name: string;
  point: number;
};

type Guest2 = {
  tag: 'GUEST';
  name: string;
  visitCount: number;
};

type User2 = Admin2 | Member2 | Guest2;

function login2(user: User2) {
  // if문으로 사용하거나 switch문으로 분기해서 사용할 수 있다.
  if (user.tag === 'ADMIN') {
    // tag를 ADMIN으로 가진 타입
    user; // Admin 타입
    console.log(`${user.name}님 현재까지 ${user.kickCount}명 강퇴했습니다.`);
  } else if (user.tag === 'MEMBER') {
    user; // Member 타입
    console.log(`${user.name}님 현재까지 ${user.point}점 모았습니다.`);
  } else {
    user; // Guest 타입
    console.log(`${user.name}님 현재까지 ${user.visitCount}번 방문하셨습니다.`);
  }

  switch (user.tag) {
    case 'ADMIN': {
      console.log(`${user.name}님 현재까지 ${user.kickCount}명 강퇴했습니다.`);
      break;
    }
    case 'MEMBER': {
      console.log(`${user.name}님 현재까지 ${user.point}점 모았습니다.`);
      break;
    }
    case 'GUEST': {
      console.log(`${user.name}님 현재까지 ${user.visitCount}번 방문하셨습니다.`);
      break;
    }
  }
}

// 이런 방식으로 프로퍼티를 사용해 분기를 나누게 되면 in 방식보다 훨씬 직관적이다
// 교집합이 불가능한 프로퍼티를 만들어 타입을 만드는 것.

// 예시
// 비동기 작업의 결과를 처리하는 객체

type AsyncTask = {
  state: 'LOADING' | 'FAILED' | 'SUCCESS';
  error?: {
    message: string;
  };
  response?: {
    data: string;
  };
};

// 로딩 중 -> 콘솔에 로딩 중 출력
// 실패 -> 실패 : 에러메시지를 출력
// 성공 -> 성공 : 데이터를 출력

// processResult는 불완전한 타입 안전성을 가짐
// 여기선 error와 response가 optional(?)이라 런타임에서 접근 시 undefined 접근 에러가 날 수도 있음
// -> 옵셔널 체이닝(?.) 또는 non-null assertion(!)을 써야 한다.
function processResult(task: AsyncTask) {
  switch (task.state) {
    case 'LOADING': {
      console.log('로딩 중');
      break;
    }
    case 'FAILED': {
      console.log(`에러 발생: ${task.error?.message}`);
      break;
    }
    case 'SUCCESS': {
      console.log(`성공: ${task.response!.data}`);
      break;
    }
  }
}

// 선택적 필드
const loading: AsyncTask = {
  state: 'LOADING',
};

const failed: AsyncTask = {
  state: 'FAILED',
  error: {
    message: '오류 발생 원인은 ~~',
  },
};

const success: AsyncTask = {
  state: 'SUCCESS',
  response: {
    data: '데이터 ~~',
  },
};

// 서로소 유니온 타입
type LoadingTask = {
  state: 'LOADING';
};

type FailedTask = {
  state: 'FAILED';
  error: {
    message: string;
  };
};

type SuccessTask = {
  state: 'SUCCESS';
  response: {
    data: string;
  };
};

type AsyncTask2 = LoadingTask | FailedTask | SuccessTask;

// 로딩 중 -> 콘솔에 로딩 중 출력
// 실패 -> 실패 : 에러메시지를 출력
// 성공 -> 성공 : 데이터를 출력
function processResult2(task: AsyncTask2) {
  switch (task.state) {
    case 'LOADING': {
      console.log('로딩 중');
      break;
    }
    case 'FAILED': {
      console.log(`에러 발생: ${task.error.message}`);
      break;
    }
    case 'SUCCESS': {
      console.log(`성공: ${task.response.data}`);
      break;
    }
  }
}
