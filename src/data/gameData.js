export const GOODS = {
  rice: {
    id: 'rice',
    name: '쌀',
    emoji: '🌾',
    price: 10,
    bg: '#FEF9C3',
    border: '#FDE047',
    desc: '두 나라 모두 만들 수 있는 기본 식량이에요.',
  },
  fruit: {
    id: 'fruit',
    name: '과일',
    emoji: '🍎',
    price: 10,
    bg: '#FFE4E6',
    border: '#FDA4AF',
    desc: '햇살이 풍부한 나라에서 잘 자라는 달콤한 과일이에요.',
  },
  cloth: {
    id: 'cloth',
    name: '옷',
    emoji: '👕',
    price: 10,
    bg: '#E0F2FE',
    border: '#7DD3FC',
    desc: '공장과 기술이 발달한 나라에서 잘 만드는 따뜻한 옷이에요.',
  },
  fish: {
    id: 'fish',
    name: '물고기',
    emoji: '🐟',
    price: 10,
    bg: '#CCFBF1',
    border: '#5EEAD4',
    desc: '바다가 넓은 나라에서 많이 잡히는 싱싱한 물고기예요.',
  },
  wood: {
    id: 'wood',
    name: '목재',
    emoji: '🪵',
    price: 10,
    bg: '#FEF3C7',
    border: '#FCD34D',
    desc: '숲이 울창한 나라에서 많이 얻는 튼튼한 나무예요.',
  },
};

export const COUNTRIES = [
  {
    id: 'sun',
    name: '햇살나라',
    env: '넓은 들판과 따뜻한 햇빛',
    resources: '비옥한 흙, 풍부한 햇빛',
    tagline: '쌀과 과일을 많이 생산하지만, 다른 나라의 물건도 필요해요.',
    initialMoney: 50,
    commonRice: 3,
    specialtyId: 'fruit',
    specialtyQty: 5,
    theme: {
      bg: '#FFFBEB',
      accent: '#F59E0B',
      text: '#92400E',
      border: '#FDE68A',
    },
  },
  {
    id: 'snow',
    name: '눈꽃나라',
    env: '시원한 산과 발달한 공장',
    resources: '풍부한 양털, 섬유 기술',
    tagline: '옷을 많이 만들지만, 날씨가 추워 쌀이 적고 과일 등이 부족해요.',
    initialMoney: 50,
    commonRice: 1,
    specialtyId: 'cloth',
    specialtyQty: 5,
    theme: {
      bg: '#F0F9FF',
      accent: '#38BDF8',
      text: '#075985',
      border: '#BAE6FD',
    },
  },
  {
    id: 'sea',
    name: '바다나라',
    env: '넓은 바다와 무역 항구',
    resources: '풍부한 수산물, 해양 자원',
    tagline: '물고기를 아주 많이 잡지만, 다른 나라에서 필요한 물건을 사 와야 해요.',
    initialMoney: 50,
    commonRice: 2,
    specialtyId: 'fish',
    specialtyQty: 5,
    theme: {
      bg: '#F0FDFA',
      accent: '#14B8A6',
      text: '#115E59',
      border: '#99F6E4',
    },
  },
  {
    id: 'forest',
    name: '숲속나라',
    env: '울창한 산림과 맑은 계곡',
    resources: '질 좋은 나무, 산림 자원',
    tagline: '목재를 아주 많이 생산하지만, 다른 나라의 특산품이 필요해요.',
    initialMoney: 50,
    commonRice: 2,
    specialtyId: 'wood',
    specialtyQty: 5,
    theme: {
      bg: '#F0FDF4',
      accent: '#22C55E',
      text: '#166534',
      border: '#BBF7D0',
    },
  },
];

/**
 * 선택된 두 나라에 맞춰 딱 3가지 상품(공통 쌀 1개 + A국 특산품 1개 + B국 특산품 1개)만 생성
 */
export function buildPairSetup(countryA, countryB) {
  const activeGoodIds = ['rice', countryA.specialtyId, countryB.specialtyId];

  const initInvA = {
    rice: countryA.commonRice,
    [countryA.specialtyId]: countryA.specialtyQty,
    [countryB.specialtyId]: 0,
  };

  const initInvB = {
    rice: countryB.commonRice,
    [countryA.specialtyId]: 0,
    [countryB.specialtyId]: countryB.specialtyQty,
  };

  return { activeGoodIds, initInvA, initInvB };
}

export const STEP_GUIDES = {
  1: '서로 다른 자연환경을 가진 두 나라를 선택하세요. 두 나라가 함께 생산하는 쌀과 각 나라만의 특산품을 볼 수 있어요.',
  2: '두 나라가 가진 3가지 상품(공통 상품 1개 + 서로 다른 상품 2개)과 가격(1개 10코인)을 확인해요!',
  3: '화폐(코인)를 사용해 상품을 팔고(수출) 사는(수입) 무역을 직접 해 보세요!',
  4: '무역 전과 후, 두 나라의 상품과 코인이 어떻게 변했는지 나란히 비교해 보아요.',
  5: '오늘 배운 수출·수입과 국제무역의 이유를 퀴즈로 확인하고 정리해 보아요!',
};
