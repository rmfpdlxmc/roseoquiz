export interface CarBrand {
  id: string;
  brandKo: string;
  brandEn: string;
  countryCode: string;
  logoSlug: string;
}

export const CAR_BRANDS: CarBrand[] = [
  // 대한민국
  { id: 'hyundai', brandKo: '현대자동차', brandEn: 'Hyundai', countryCode: 'kr', logoSlug: 'hyundai' },
  { id: 'kia', brandKo: '기아', brandEn: 'Kia', countryCode: 'kr', logoSlug: 'kia' },
  { id: 'genesis', brandKo: '제네시스', brandEn: 'Genesis', countryCode: 'kr', logoSlug: 'genesis' },
  { id: 'ssangyong', brandKo: '쌍용자동차', brandEn: 'SsangYong', countryCode: 'kr', logoSlug: 'ssangyong' },
  { id: 'daewoo', brandKo: '대우자동차', brandEn: 'Daewoo', countryCode: 'kr', logoSlug: 'daewoo' },

  // 일본
  { id: 'toyota', brandKo: '토요타', brandEn: 'Toyota', countryCode: 'jp', logoSlug: 'toyota' },
  { id: 'honda', brandKo: '혼다', brandEn: 'Honda', countryCode: 'jp', logoSlug: 'honda' },
  { id: 'nissan', brandKo: '닛산', brandEn: 'Nissan', countryCode: 'jp', logoSlug: 'nissan' },
  { id: 'mazda', brandKo: '마쓰다', brandEn: 'Mazda', countryCode: 'jp', logoSlug: 'mazda' },
  { id: 'subaru', brandKo: '스바루', brandEn: 'Subaru', countryCode: 'jp', logoSlug: 'subaru' },
  { id: 'lexus', brandKo: '렉서스', brandEn: 'Lexus', countryCode: 'jp', logoSlug: 'lexus' },
  { id: 'infiniti', brandKo: '인피니티', brandEn: 'Infiniti', countryCode: 'jp', logoSlug: 'infiniti' },
  { id: 'acura', brandKo: '아큐라', brandEn: 'Acura', countryCode: 'jp', logoSlug: 'acura' },
  { id: 'mitsubishi', brandKo: '미쓰비시', brandEn: 'Mitsubishi', countryCode: 'jp', logoSlug: 'mitsubishi' },
  { id: 'suzuki', brandKo: '스즈키', brandEn: 'Suzuki', countryCode: 'jp', logoSlug: 'suzuki' },
  { id: 'daihatsu', brandKo: '다이하쓰', brandEn: 'Daihatsu', countryCode: 'jp', logoSlug: 'daihatsu' },
  { id: 'isuzu', brandKo: '이스즈', brandEn: 'Isuzu', countryCode: 'jp', logoSlug: 'isuzu' },
  { id: 'datsun', brandKo: '닷선', brandEn: 'Datsun', countryCode: 'jp', logoSlug: 'datsun' },
  { id: 'scion', brandKo: '사이언', brandEn: 'Scion', countryCode: 'jp', logoSlug: 'scion' },
  { id: 'mitsuoka', brandKo: '미쓰오카', brandEn: 'Mitsuoka', countryCode: 'jp', logoSlug: 'mitsuoka' },
  { id: 'hino', brandKo: '히노', brandEn: 'Hino', countryCode: 'jp', logoSlug: 'hino' },

  // 독일
  { id: 'mercedes-benz', brandKo: '메르세데스-벤츠', brandEn: 'Mercedes-Benz', countryCode: 'de', logoSlug: 'mercedes-benz' },
  { id: 'mercedes-amg', brandKo: '메르세데스-AMG', brandEn: 'Mercedes-AMG', countryCode: 'de', logoSlug: 'mercedes-amg' },
  { id: 'bmw', brandKo: 'BMW', brandEn: 'BMW', countryCode: 'de', logoSlug: 'bmw' },
  { id: 'audi', brandKo: '아우디', brandEn: 'Audi', countryCode: 'de', logoSlug: 'audi' },
  { id: 'volkswagen', brandKo: '폭스바겐', brandEn: 'Volkswagen', countryCode: 'de', logoSlug: 'volkswagen' },
  { id: 'porsche', brandKo: '포르쉐', brandEn: 'Porsche', countryCode: 'de', logoSlug: 'porsche' },
  { id: 'opel', brandKo: '오펠', brandEn: 'Opel', countryCode: 'de', logoSlug: 'opel' },
  { id: 'maybach', brandKo: '마이바흐', brandEn: 'Maybach', countryCode: 'de', logoSlug: 'maybach' },
  { id: 'smart', brandKo: '스마트', brandEn: 'Smart', countryCode: 'de', logoSlug: 'smart' },
  { id: 'alpina', brandKo: '알피나', brandEn: 'Alpina', countryCode: 'de', logoSlug: 'alpina' },
  { id: 'brabus', brandKo: '브라부스', brandEn: 'Brabus', countryCode: 'de', logoSlug: 'brabus' },
  { id: 'mansory', brandKo: '만소리', brandEn: 'Mansory', countryCode: 'de', logoSlug: 'mansory' },
  { id: 'ruf', brandKo: '루프', brandEn: 'RUF', countryCode: 'de', logoSlug: 'ruf' },
  { id: 'gumpert', brandKo: '굼페르트', brandEn: 'Gumpert', countryCode: 'de', logoSlug: 'gumpert' },
  { id: 'borgward', brandKo: '보그바르트', brandEn: 'Borgward', countryCode: 'de', logoSlug: 'borgward' },
  { id: 'man', brandKo: 'MAN', brandEn: 'MAN', countryCode: 'de', logoSlug: 'man' },

  // 미국
  { id: 'ford', brandKo: '포드', brandEn: 'Ford', countryCode: 'us', logoSlug: 'ford' },
  { id: 'chevrolet', brandKo: '쉐보레', brandEn: 'Chevrolet', countryCode: 'us', logoSlug: 'chevrolet' },
  { id: 'tesla', brandKo: '테슬라', brandEn: 'Tesla', countryCode: 'us', logoSlug: 'tesla' },
  { id: 'jeep', brandKo: '지프', brandEn: 'Jeep', countryCode: 'us', logoSlug: 'jeep' },
  { id: 'cadillac', brandKo: '캐딜락', brandEn: 'Cadillac', countryCode: 'us', logoSlug: 'cadillac' },
  { id: 'gmc', brandKo: 'GMC', brandEn: 'GMC', countryCode: 'us', logoSlug: 'gmc' },
  { id: 'buick', brandKo: '뷰익', brandEn: 'Buick', countryCode: 'us', logoSlug: 'buick' },
  { id: 'chrysler', brandKo: '크라이슬러', brandEn: 'Chrysler', countryCode: 'us', logoSlug: 'chrysler' },
  { id: 'dodge', brandKo: '닷지', brandEn: 'Dodge', countryCode: 'us', logoSlug: 'dodge' },
  { id: 'ram', brandKo: '램', brandEn: 'Ram', countryCode: 'us', logoSlug: 'ram' },
  { id: 'lincoln', brandKo: '링컨', brandEn: 'Lincoln', countryCode: 'us', logoSlug: 'lincoln' },
  { id: 'rivian', brandKo: '리비안', brandEn: 'Rivian', countryCode: 'us', logoSlug: 'rivian' },
  { id: 'lucid', brandKo: '루시드', brandEn: 'Lucid', countryCode: 'us', logoSlug: 'lucid' },
  { id: 'hummer', brandKo: '허머', brandEn: 'Hummer', countryCode: 'us', logoSlug: 'hummer' },
  { id: 'pontiac', brandKo: '폰티악', brandEn: 'Pontiac', countryCode: 'us', logoSlug: 'pontiac' },
  { id: 'oldsmobile', brandKo: '올즈모빌', brandEn: 'Oldsmobile', countryCode: 'us', logoSlug: 'oldsmobile' },
  { id: 'mercury', brandKo: '머큐리', brandEn: 'Mercury', countryCode: 'us', logoSlug: 'mercury' },
  { id: 'plymouth', brandKo: '플리머스', brandEn: 'Plymouth', countryCode: 'us', logoSlug: 'plymouth' },
  { id: 'fisker', brandKo: '피스커', brandEn: 'Fisker', countryCode: 'us', logoSlug: 'fisker' },
  { id: 'karma', brandKo: '카르마', brandEn: 'Karma', countryCode: 'us', logoSlug: 'karma' },
  { id: 'hennessey', brandKo: '헤네시', brandEn: 'Hennessey', countryCode: 'us', logoSlug: 'hennessey' },
  { id: 'saleen', brandKo: '살린', brandEn: 'Saleen', countryCode: 'us', logoSlug: 'saleen' },
  { id: 'peterbilt', brandKo: '피터빌트', brandEn: 'Peterbilt', countryCode: 'us', logoSlug: 'peterbilt' },
  { id: 'kenworth', brandKo: '켄워스', brandEn: 'Kenworth', countryCode: 'us', logoSlug: 'kenworth' },
  { id: 'mack', brandKo: '맥 트럭', brandEn: 'Mack', countryCode: 'us', logoSlug: 'mack' },

  // 이탈리아
  { id: 'ferrari', brandKo: '페라리', brandEn: 'Ferrari', countryCode: 'it', logoSlug: 'ferrari' },
  { id: 'lamborghini', brandKo: '람보르기니', brandEn: 'Lamborghini', countryCode: 'it', logoSlug: 'lamborghini' },
  { id: 'maserati', brandKo: '마세라티', brandEn: 'Maserati', countryCode: 'it', logoSlug: 'maserati' },
  { id: 'alfa-romeo', brandKo: '알파 로메오', brandEn: 'Alfa Romeo', countryCode: 'it', logoSlug: 'alfa-romeo' },
  { id: 'fiat', brandKo: '피아트', brandEn: 'Fiat', countryCode: 'it', logoSlug: 'fiat' },
  { id: 'lancia', brandKo: '란치아', brandEn: 'Lancia', countryCode: 'it', logoSlug: 'lancia' },
  { id: 'pagani', brandKo: '파가니', brandEn: 'Pagani', countryCode: 'it', logoSlug: 'pagani' },
  { id: 'abarth', brandKo: '아바르트', brandEn: 'Abarth', countryCode: 'it', logoSlug: 'abarth' },
  { id: 'pininfarina', brandKo: '피닌파리나', brandEn: 'Pininfarina', countryCode: 'it', logoSlug: 'pininfarina' },
  { id: 'italdesign', brandKo: '이탈디자인', brandEn: 'Italdesign', countryCode: 'it', logoSlug: 'italdesign' },
  { id: 'de-tomaso', brandKo: '데 토마소', brandEn: 'De Tomaso', countryCode: 'it', logoSlug: 'de-tomaso' },
  { id: 'iveco', brandKo: '이베코', brandEn: 'Iveco', countryCode: 'it', logoSlug: 'iveco' },

  // 프랑스
  { id: 'renault', brandKo: '르노', brandEn: 'Renault', countryCode: 'fr', logoSlug: 'renault' },
  { id: 'peugeot', brandKo: '푸조', brandEn: 'Peugeot', countryCode: 'fr', logoSlug: 'peugeot' },
  { id: 'citroen', brandKo: '시트로엥', brandEn: 'Citroën', countryCode: 'fr', logoSlug: 'citroen' },
  { id: 'bugatti', brandKo: '부가티', brandEn: 'Bugatti', countryCode: 'fr', logoSlug: 'bugatti' },
  { id: 'ds', brandKo: 'DS 오토모빌', brandEn: 'DS Automobiles', countryCode: 'fr', logoSlug: 'ds' },
  { id: 'alpine', brandKo: '알핀', brandEn: 'Alpine', countryCode: 'fr', logoSlug: 'alpine' },

  // 영국
  { id: 'aston-martin', brandKo: '애스턴 마틴', brandEn: 'Aston Martin', countryCode: 'gb', logoSlug: 'aston-martin' },
  { id: 'bentley', brandKo: '벤틀리', brandEn: 'Bentley', countryCode: 'gb', logoSlug: 'bentley' },
  { id: 'rolls-royce', brandKo: '롤스로이스', brandEn: 'Rolls-Royce', countryCode: 'gb', logoSlug: 'rolls-royce' },
  { id: 'jaguar', brandKo: '재규어', brandEn: 'Jaguar', countryCode: 'gb', logoSlug: 'jaguar' },
  { id: 'land-rover', brandKo: '랜드로버', brandEn: 'Land Rover', countryCode: 'gb', logoSlug: 'land-rover' },
  { id: 'mini', brandKo: '미니', brandEn: 'MINI', countryCode: 'gb', logoSlug: 'mini' },
  { id: 'mclaren', brandKo: '맥라렌', brandEn: 'McLaren', countryCode: 'gb', logoSlug: 'mclaren' },
  { id: 'lotus', brandKo: '로터스', brandEn: 'Lotus', countryCode: 'gb', logoSlug: 'lotus' },
  { id: 'mg', brandKo: 'MG', brandEn: 'MG', countryCode: 'gb', logoSlug: 'mg' },
  { id: 'vauxhall', brandKo: '복스홀', brandEn: 'Vauxhall', countryCode: 'gb', logoSlug: 'vauxhall' },
  { id: 'morgan', brandKo: '모건', brandEn: 'Morgan', countryCode: 'gb', logoSlug: 'morgan' },
  { id: 'caterham', brandKo: '케이터햄', brandEn: 'Caterham', countryCode: 'gb', logoSlug: 'caterham' },
  { id: 'tvr', brandKo: 'TVR', brandEn: 'TVR', countryCode: 'gb', logoSlug: 'tvr' },
  { id: 'noble', brandKo: '노블', brandEn: 'Noble', countryCode: 'gb', logoSlug: 'noble' },
  { id: 'ariel', brandKo: '아리엘', brandEn: 'Ariel', countryCode: 'gb', logoSlug: 'ariel' },
  { id: 'rover', brandKo: '로버', brandEn: 'Rover', countryCode: 'gb', logoSlug: 'rover' },
  { id: 'triumph', brandKo: '트라이엄프', brandEn: 'Triumph', countryCode: 'gb', logoSlug: 'triumph' },
  { id: 'austin', brandKo: '오스틴', brandEn: 'Austin', countryCode: 'gb', logoSlug: 'austin' },

  // 스웨덴
  { id: 'volvo', brandKo: '볼보', brandEn: 'Volvo', countryCode: 'se', logoSlug: 'volvo' },
  { id: 'polestar', brandKo: '폴스타', brandEn: 'Polestar', countryCode: 'se', logoSlug: 'polestar' },
  { id: 'koenigsegg', brandKo: '코닉세그', brandEn: 'Koenigsegg', countryCode: 'se', logoSlug: 'koenigsegg' },
  { id: 'saab', brandKo: '사브', brandEn: 'Saab', countryCode: 'se', logoSlug: 'saab' },
  { id: 'scania', brandKo: '스카니아', brandEn: 'Scania', countryCode: 'se', logoSlug: 'scania' },

  // 기타 유럽
  { id: 'skoda', brandKo: '스코다', brandEn: 'Škoda', countryCode: 'cz', logoSlug: 'skoda' },
  { id: 'tatra', brandKo: '타트라', brandEn: 'Tatra', countryCode: 'cz', logoSlug: 'tatra' },
  { id: 'seat', brandKo: '세아트', brandEn: 'SEAT', countryCode: 'es', logoSlug: 'seat' },
  { id: 'cupra', brandKo: '쿠프라', brandEn: 'Cupra', countryCode: 'es', logoSlug: 'cupra' },
  { id: 'dacia', brandKo: '다치아', brandEn: 'Dacia', countryCode: 'ro', logoSlug: 'dacia' },
  { id: 'lada', brandKo: '라다', brandEn: 'Lada', countryCode: 'ru', logoSlug: 'lada' },
  { id: 'spyker', brandKo: '스파이커', brandEn: 'Spyker', countryCode: 'nl', logoSlug: 'spyker' },
  { id: 'donkervoort', brandKo: '돈커부트', brandEn: 'Donkervoort', countryCode: 'nl', logoSlug: 'donkervoort' },
  { id: 'daf', brandKo: 'DAF', brandEn: 'DAF', countryCode: 'nl', logoSlug: 'daf' },
  { id: 'ktm', brandKo: 'KTM', brandEn: 'KTM', countryCode: 'at', logoSlug: 'ktm' },
  { id: 'rimac', brandKo: '리막', brandEn: 'Rimac', countryCode: 'hr', logoSlug: 'rimac' },
  { id: 'zenvo', brandKo: '젠보', brandEn: 'Zenvo', countryCode: 'dk', logoSlug: 'zenvo' },

  // 중국 / 대만 / 말레이시아 / 베트남 / 인도 / 호주
  { id: 'byd', brandKo: 'BYD', brandEn: 'BYD', countryCode: 'cn', logoSlug: 'byd' },
  { id: 'nio', brandKo: '니오', brandEn: 'NIO', countryCode: 'cn', logoSlug: 'nio' },
  { id: 'xpeng', brandKo: '샤오펑', brandEn: 'XPeng', countryCode: 'cn', logoSlug: 'xpeng' },
  { id: 'geely', brandKo: '지리자동차', brandEn: 'Geely', countryCode: 'cn', logoSlug: 'geely' },
  { id: 'chery', brandKo: '체리자동차', brandEn: 'Chery', countryCode: 'cn', logoSlug: 'chery' },
  { id: 'haval', brandKo: '하발', brandEn: 'Haval', countryCode: 'cn', logoSlug: 'haval' },
  { id: 'great-wall', brandKo: '창청자동차', brandEn: 'Great Wall', countryCode: 'cn', logoSlug: 'great-wall' },
  { id: 'hongqi', brandKo: '홍치', brandEn: 'Hongqi', countryCode: 'cn', logoSlug: 'hongqi' },
  { id: 'lynk-and-co', brandKo: '링크앤코', brandEn: 'Lynk & Co', countryCode: 'cn', logoSlug: 'lynk-and-co' },
  { id: 'zeekr', brandKo: '지커', brandEn: 'Zeekr', countryCode: 'cn', logoSlug: 'zeekr' },
  { id: 'li-auto', brandKo: '리오토', brandEn: 'Li Auto', countryCode: 'cn', logoSlug: 'li-auto' },
  { id: 'leapmotor', brandKo: '리프모터', brandEn: 'Leapmotor', countryCode: 'cn', logoSlug: 'leapmotor' },
  { id: 'roewe', brandKo: '로위', brandEn: 'Roewe', countryCode: 'cn', logoSlug: 'roewe' },
  { id: 'wuling', brandKo: '우링', brandEn: 'Wuling', countryCode: 'cn', logoSlug: 'wuling' },
  { id: 'luxgen', brandKo: '럭스젠', brandEn: 'Luxgen', countryCode: 'tw', logoSlug: 'luxgen' },
  { id: 'proton', brandKo: '프로톤', brandEn: 'Proton', countryCode: 'my', logoSlug: 'proton' },
  { id: 'perodua', brandKo: '페로두아', brandEn: 'Perodua', countryCode: 'my', logoSlug: 'perodua' },
  { id: 'vinfast', brandKo: '빈패스트', brandEn: 'VinFast', countryCode: 'vn', logoSlug: 'vinfast' },
  { id: 'tata', brandKo: '타타자동차', brandEn: 'Tata Motors', countryCode: 'in', logoSlug: 'tata' },
  { id: 'mahindra', brandKo: '마힌드라', brandEn: 'Mahindra', countryCode: 'in', logoSlug: 'mahindra' },
  { id: 'holden', brandKo: '홀덴', brandEn: 'Holden', countryCode: 'au', logoSlug: 'holden' },
];

export function getCarLogoUrl(slug: string): string {
  return `https://cdn.jsdelivr.net/gh/filippofilip95/car-logos-dataset@v2.8.0/logos/optimized/${slug}.png`;
}

// Tier 1: 아주 잘 아는 브랜드 (29개)
export const FAMILIAR_CAR_IDS = new Set<string>([
  'hyundai', 'kia', 'genesis', 'toyota', 'honda', 'nissan', 'mazda', 'lexus',
  'mercedes-benz', 'bmw', 'audi', 'volkswagen', 'porsche', 'ford', 'chevrolet',
  'tesla', 'jeep', 'cadillac', 'ferrari', 'lamborghini', 'maserati', 'renault',
  'peugeot', 'volvo', 'bentley', 'rolls-royce', 'jaguar', 'land-rover', 'mini',
]);

// Tier 2: 들어봤거나 알 수도 있는 브랜드 (77개)
export const MEDIUM_CAR_IDS = new Set<string>([
  'ssangyong', 'daewoo', 'subaru', 'infiniti', 'acura', 'mitsubishi', 'suzuki',
  'isuzu', 'mercedes-amg', 'opel', 'maybach', 'smart', 'gmc', 'buick', 'chrysler',
  'dodge', 'ram', 'lincoln', 'rivian', 'lucid', 'hummer', 'alfa-romeo', 'fiat',
  'pagani', 'abarth', 'citroen', 'bugatti', 'alpine', 'aston-martin', 'mclaren',
  'lotus', 'mg', 'polestar', 'koenigsegg', 'saab', 'scania', 'skoda', 'seat',
  'cupra', 'dacia', 'byd', 'nio', 'xpeng', 'geely', 'chery', 'vinfast', 'tata',
  'rimac', 'datsun', 'scion', 'alpina', 'brabus', 'mansory', 'ruf', 'pontiac',
  'oldsmobile', 'mercury', 'plymouth', 'fisker', 'karma', 'hennessey', 'lancia',
  'pininfarina', 'italdesign', 'de-tomaso', 'iveco', 'ds', 'vauxhall', 'morgan',
  'caterham', 'tvr', 'rover', 'triumph', 'austin', 'lada', 'spyker', 'ktm',
  'zenvo', 'hongqi', 'lynk-and-co', 'zeekr', 'proton', 'mahindra', 'holden',
]);
