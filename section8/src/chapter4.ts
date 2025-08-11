/**
 * ✅ 템플릿 리터럴 타입 (Template Literal Types)
 * - 문자열 리터럴을 조합해서 새로운 문자열 타입을 만드는 기능
 * - `${...}` 문법 사용 (JS 템플릿 리터럴과 유사하지만 타입 수준에서 작동)
 */

type Color = 'red' | 'black' | 'green';

type Aniaml = 'dog' | 'cat' | 'chicken';

// type ColoredAnimal = 'red-dog' | 'red-cat' | 'red-chicken' | 'black-dog' ...

// ✅ 아래 타입은 모든 Color-Animal 조합을 유니온 타입으로 생성함
// 'red-dog' | 'red-cat' | 'red-chicken' |
// 'black-dog' | 'black-cat' | ... 등
type ColoredAnimal = `${Color}-${Aniaml}`;
