/**
 * 인터페이스와 클래스
 *
 * interface는 클래스의 설계도 역할을 한다.
 * 클래스가 어떤 속성과 메서드를 반드시 가져야 하는지 규정한다.
 */

interface CharacterInterface {
  name: string;
  moveSpeed: number;
  move(): void;
}

/**
 * class Character가 CharacterInterface를 구현(implements)함
 *
 * → 반드시 name, moveSpeed 속성과 move() 메서드를 구현해야 함
 */
class Character implements CharacterInterface {
  // 생성자에서 public 키워드를 붙이면 자동으로 클래스의 속성으로 선언되고 초기화됨
  // interface로 정의한 클래스의 생성자 매개변수는 무조건 public만 사용 가능
  constructor(public name: string, public moveSpeed: number) {
    // 아래 초기화는 생략해도 됨 (위 constructor의 public이 자동으로 속성 선언 + 할당)
    // this.name = name;
    // this.moveSpeed = moveSpeed;
  }

  // interface에서 정의된 move 메서드를 구현
  move(): void {
    console.log(`${this.moveSpeed} 속도로 이동!`);
  }
}
