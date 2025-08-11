// 타입 별칭
type User = {
  id: number;
  name: string;
  nickname: string;
  birth: string;
  bio: string;
  location: string;
};

let user: User = {
  id: 1,
  name: '김민규',
  nickname: 'kmg',
  birth: '1999.01.25',
  bio: '안녕하세용',
  location: '부산',
};

let user2: User = {
  id: 2,
  name: '김만두',
  nickname: 'kmd',
  birth: '2000.02.26',
  bio: '헬로드래곤',
  location: '대구',
};

// 인덱스 시그니처
type CountryCodes = {
  [key: string]: string;
};

let countryCodes: CountryCodes = {
  Korea: 'ko',
  UnitedState: 'us',
  UnitedKingdom: 'uk',
};

type CountryNumberCodes = {
  [key: string]: number;
  Korea: number;
};

// let countryNumberCodes: CountryNumberCodes = {};

// let countryNumberCodes: CountryNumberCodes = {
//   Korea: 410,
//   UnitedState: 840,
//   UnitedKingdom: 826,
// };
