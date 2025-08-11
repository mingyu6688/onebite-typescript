/**
 * 접근 제어자 (Access Modifier)
 * - 클래스 내부의 속성과 메서드에 대한 접근 범위를 설정할 수 있는 키워드
 * - 종류: public, private, protected
 */

class Employee {
  /**
   * 생성자에서 접근 제어자 사용
   * - public: 외부 어디서든 접근 가능
   * - private: 해당 클래스 내부에서만 접근 가능 (외부 및 자식 클래스에서 접근 불가)
   * - protected: 클래스 내부 + 자식 클래스에서만 접근 가능 (외부에서 불가)
   */
  constructor(public name: string, private age: number, protected position: string) {
    // 생성자 매개변수에 접근 제어자를 붙이면 자동으로 필드가 생성됨
    this.name = name;
    this.age = age;
    this.position = position;
  }

  work() {
    console.log('일함');
  }
}

// 인스턴스 생성
const employee = new Employee('김민규', 26, 'developer');

// public 필드는 자유롭게 접근 가능
employee.name = '홍길동';

// private, protected 필드는 외부에서 접근 불가 → 오류 발생
// employee.age = 30;         // ❌ 오류
// employee.position = 'CEO'; // ❌ 오류

console.log(employee);

/**
 * 클래스 상속: ExecutiveOfficer는 Employee를 확장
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

  func() {
    //this.age;  // ❌ private: 자식 클래스에서도 접근 불가
    this.position; // ✅ protected: 자식 클래스에서 접근 가능
  }
}

