/**
 * infer
 */

type Func = () => string;

type ReturnType<T> = T extends () => string ? string : never;

type answer = ReturnType<Func>;
// Func가 반환하는 타입 string이 ReturnType의 extends 오른쪽에 있는 () => string의 서브 타입인가? 를 확인 후 참이라면 string을 반환

type FuncA = () => string;

type FuncB = () => number;

type A = ReturnType<FuncA>;

type B = ReturnType<FuncB>;

// 조건부 타입을 쓸 때 extends의 우항, 즉 비교하는 타입의 반환값 타입을 string으로 고정해두었기 떄문에 어쩔 수 없이 이 함수의 반환값이 string타입인지 밖에 확인이 불가능했음

type ReturnTypeInferR<T> = T extends () => infer R ? R : never;
// infer R 은 타입 변수처럼 생각하면 된다
// 조건식을 참으로 만드는 infer R의 타입을 추론한다

type inferA = ReturnTypeInferR<FuncA>;

type inferB = ReturnTypeInferR<FuncB>;

type inferC = ReturnTypeInferR<number>;

/**
 * 예제
 */
type PromiseUnpack<T> = T extends Promise<infer R> ? R : never;
// 1. T는 프로미스 타입이어야 한다.
// 2. 프로미스 타입의 결과값 타입을 반환해야 한다.

type PromiseA = PromiseUnpack<Promise<number>>;
// Promise 타입의 결과값 <number>만 가져와 PromiseUnpack에 사용
// Promise<number> 타입의 서브타입이 될 수 있는 infer R을 추론, 결과타입은 number가 된다
// number

type PromiseB = PromiseUnpack<Promise<string>>;
// string

// 이렇게 infer를 사용하면 조건부 타입 내에서 타입을 추론시키는게 가능함