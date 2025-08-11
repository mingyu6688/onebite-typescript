// void
// 아무것도 없음을 의미하는 타입

function func1(): string {
  return 'hello';
}

function func2(): void {
  console.log('hello');
}

console.log(func2());

// never
// never -> 존재하지 않는
// 불가능한 타입

function func3(): never {
  while (true) {}
}

function func4(): never {
  throw new Error();
}

const num1: number = 10;
let num2: 10 = 10;
num2 = num1;