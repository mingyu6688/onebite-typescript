/**
 * 제네릭 클래스 (Generic Class)
 * - 클래스 내부에서 사용할 타입을 외부에서 지정
 * - 다양한 타입의 데이터를 유연하게 다룰 수 있음
 */

// 제네릭을 사용하지 않은 기존 방식
// class NumberList {
//   constructor(private list: number[]) {
//     // this.list = list; // private 접근 제어자로 인해 자동 생성
//   }

//   push(data: number) {
//     this.list.push(data);
//   }

//   pop() {
//     return this.list.pop();
//   }

//   print() {
//     console.log(this.list);
//   }
// }

// const numberList = new NumberList([1, 2, 3]);
// numberList.pop();
// numberList.push(4);
// numberList.print();

// 🔸 T: 이 클래스가 다룰 데이터의 타입
class List<T> {
  // 생성자에서 list를 private으로 받음
  // → this.list = list 는 생략 가능 (접근 제어자 자동 처리)
  constructor(private list: T[]) {}

  push(data: T) {
    this.list.push(data);
  }
  pop() {
    return this.list.pop();
  }
  print() {
    console.log(this.list);
  }
}

// ✅ 숫자 리스트 사용
const numberList = new List([1, 2, 3]);
numberList.pop();
numberList.push(4);
numberList.print();

// ✅ 문자열 리스트 사용
const stringList = new List(['1', '2']);
stringList.push('hello');
