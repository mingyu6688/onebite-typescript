/**
 * 타입스크립트의 클래스
 * → 객체를 생성하는 틀(청사진, 붕어빵 틀)
 * → 자바스크립트 클래스와 유사하지만 타입을 명시할 수 있다는 점이 다름
 */

// 일반 객체 리터럴 방식
const employee = {
  name: '김민규',
  age: 26,
  position: 'developer',
  work() {
    console.log('일함');
  },
};

/**
 * 클래스 선언 방식
 */
class Employee {
  // 필드(속성)의 타입 명시
  name: string;
  age: number;
  position: string;

  /**
   * 생성자(constructor)
   * - 클래스를 new 키워드로 생성할 때 호출됨
   * - this 키워드를 사용해 인스턴스의 속성을 초기화
   */
  constructor(name: string, age: number, position: string) {
    this.name = name;
    this.age = age;
    this.position = position;
  }

  // 메서드
  work() {
    console.log('일함');
  }
}

// Employee 클래스를 기반으로 인스턴스 생성
const employeeB = new Employee('김민규', 26, '개발자');
console.log(employeeB);

/**
 * 클래스 자체가 타입으로도 사용될 수 있음
 * → 구조만 맞으면 객체 리터럴 방식으로도 할당 가능
 */
const employeeC: Employee = {
  name: '',
  age: 1,
  position: '',
  work() {},
};

/**
 * 클래스 상속 (extends)
 * → 부모 클래스의 속성과 메서드를 그대로 물려받고, 추가 속성/기능 확장 가능
 */
class ExecutiveOfficer extends Employee {
  // 추가된 필드
  officeNumber: number;

  // 생성자
  constructor(name: string, age: number, position: string, officeNumber: number) {
    // super()로 부모 클래스 생성자 호출
    super(name, age, position);
    this.officeNumber = officeNumber;
  }
}
