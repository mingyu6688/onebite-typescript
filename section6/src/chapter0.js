/**
 * 자바스크립트의 클래스
 * → 같은 구조의 객체를 반복해서 쉽게 생성할 수 있도록 돕는 "틀"
 * → 붕어빵(객체)을 찍어내는 붕어빵 틀(클래스)과 같은 개념
 */

// studentA, studentB는 각각 독립적인 객체지만 구조가 똑같아 코드가 중복됨
let studentA = {
  name: '김민규',
  grade: 'A+',
  age: 26,
  study() {
    console.log('열심히 공부 함');
  },
  introduce() {
    console.log('안녕하세요!');
  },
};

let studentB = {
  name: '홍길동',
  grade: 'B-',
  age: 26,
  study() {
    console.log('열심히 공부 함');
  },
  introduce() {
    console.log('안녕하세요!');
  },
};

// 각각 메서드 실행
console.log(studentA);
studentA.study();
studentA.introduce();

/**
 * 클래스 정의: Student
 * - 생성자(constructor)로 name, grade, age를 초기화
 * - study(), introduce() 메서드 포함
 */
class Student {
  constructor(name, grade, age) {
    this.name = name;
    this.grade = grade;
    this.age = age;
  }

  // 인스턴스 메서드
  study() {
    console.log('열심히 공부 함');
  }

  introduce() {
    console.log(`안녕하세요! ${this.name} 입니다!`);
  }
}

// 클래스 기반으로 만든 객체 = 인스턴스
let studentC = new Student('김모씨', 'C+', 25);

console.log(studentC);
studentC.study();
studentC.introduce();

/**
 * StudentDeveloper 클래스는 Student를 상속(extends)함
 * → 기존 Student의 속성과 메서드를 그대로 물려받음
 * → height(키)를 추가로 초기화함
 */
class StudentDeveloper extends Student {
  constructor(name, grade, age, height) {
    // 부모 클래스(Student)의 생성자 호출 = super() → name, grade, age 초기화
    super(name, grade, age);
    this.height = height; // 자식 클래스에서 추가된 속성
  }

  // 자식 클래스에서만 존재하는 메서드
  develop() {
    console.log('개발을 시작합니다!');
  }
}

// StudentDeveloper 인스턴스 생성
let studentD = new StudentDeveloper('아무개', 'S+', 24, 175);
console.log(studentD);
studentD.introduce();
studentD.develop();
