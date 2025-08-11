// 16. Enum 타입
// 문제:

// 1. Role이라는 enum을 정의 ('Admin', 'User', 'Guest')
// 2. role을 받아서 권한을 출력하는 함수 작성

enum Role {
  Admin = 0,
  User = 1,
  Guest = 2,
}

const example = {
  0: { auth: 'all' },
  1: { auth: 'write, read' },
  2: { auth: 'read' },
};

const printAuth = (role: Role) => {
  console.log(`허용된 권한: ${example[role].auth}`);
};

printAuth(Role.Admin);
