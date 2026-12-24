// 업종별 추천: 업종을 고르면 어울리는 테마와 섹션을 한 번에 맞춰 준다.
// 업종별 분위기와 피할 점은 ui-ux-pro-max-skill(MIT, THIRD_PARTY_NOTICES.md)의 ui-reasoning.csv를 참고해
// 이 사이트의 테마·섹션과 국내 업종에 맞게 다시 쓴 것이다.
//
// 후기·신뢰 로고·통계·가격표는 추천에 넣지 않는다. 실제 자료가 없으면 AI가 지어내기 쉬운 섹션이다.
// 갤러리도 사진이 여러 장 있어야 채워지므로 넣지 않는다. 필요한 사람은 빌더에서 켜면 된다.
// 모든 업종에 내비게이션, 히어로, 소개, 자주 묻는 질문, CTA, 푸터가 들어 있다. 4주차 수업이 이 여섯 개를 기준으로 진행된다.
export interface Industry {
  id: string;
  nameKo: string;
  whyKo: string; // 이 테마를 권하는 이유. 고른 뒤 화면에 보여 준다
  briefKo: string; // "어떤 사이트인가요?" 칸의 예시
  theme: string;
  sections: string[]; // "hero.split" 형식, 위에서 아래 순서
  name: string; // 프롬프트에 들어가는 영어 이름
  avoid: string; // 프롬프트에 들어가는 피할 점 (영어)
}

export const INDUSTRIES: Industry[] = [
  {
    id: 'sales',
    nameKo: '분양·모델하우스',
    whyKo: '군더더기 없는 화면이라 현장 사진과 방문 안내가 먼저 보입니다.',
    briefKo: '예: 신축 오피스텔 모델하우스 방문 안내 페이지. 직장인에게 위치와 둘러보는 순서를 알리고 방문 예약을 받는다.',
    theme: 'clean-minimal',
    sections: ['nav.simple', 'hero.split', 'about.story', 'faq.accordion', 'cta.banner', 'footer.minimal'],
    name: 'Real estate sales and show homes',
    avoid: 'cluttered layouts, small or decorative-only photo areas, a hidden visit or contact button',
  },
  {
    id: 'property',
    nameKo: '건물·입주사 관리',
    whyKo: '안내문이 또렷하게 읽히는 안정적인 스타일입니다.',
    briefKo: '예: 오피스 빌딩 입주사 안내 페이지. 공용시설 이용 방법과 점검 안내를 알리고 불편 접수를 받는다.',
    theme: 'corporate-blue',
    sections: ['nav.simple', 'hero.split', 'about.story', 'faq.two-column', 'cta.banner', 'footer.columns'],
    name: 'Building and property management',
    avoid: 'marketing hype, hidden contact details, notices buried in long paragraphs',
  },
  {
    id: 'rental',
    nameKo: '임대·공간 소개',
    whyKo: '따뜻한 종이색이 공간 사진과 잘 어울립니다.',
    briefKo: '예: 1인 사무실 임차인 모집 페이지. 공간 분위기와 이용 방법을 보여 주고 둘러보기 신청을 받는다.',
    theme: 'warm-editorial',
    sections: ['nav.simple', 'hero.split', 'about.story', 'faq.accordion', 'cta.card', 'footer.minimal'],
    name: 'Rental spaces',
    avoid: 'dark or cramped photo areas, confusing layouts, a complicated booking path',
  },
  {
    id: 'interior',
    nameKo: '인테리어·건축',
    whyKo: '잡지 같은 화면이라 시공 사진과 이야기가 돋보입니다.',
    briefKo: '예: 거실을 바꾸고 싶은 신혼부부에게 거실 인테리어를 알리고 상담 신청을 받는 페이지.',
    theme: 'warm-editorial',
    sections: ['nav.simple', 'hero.split', 'about.story', 'faq.accordion', 'cta.banner', 'footer.minimal'],
    name: 'Interior design and architecture',
    avoid: 'excessive decoration, cluttered layouts, anything that competes with the photos',
  },
  {
    id: 'construction',
    nameKo: '건설·시행',
    whyKo: '굵은 글자와 반듯한 격자가 사업 내용을 힘 있게 보여 줍니다.',
    briefKo: '예: 개발사업 설명회 안내 페이지. 사업 개요와 진행 순서를 알리고 참석 신청을 받는다.',
    theme: 'swiss-typo',
    sections: ['nav.simple', 'hero.statement', 'about.story', 'faq.two-column', 'cta.banner', 'footer.columns'],
    name: 'Construction and development',
    avoid: 'purple or pink gradients, ornamental effects, vague project descriptions',
  },
  {
    id: 'finance',
    nameKo: '은행·대출 상담',
    whyKo: '믿음직한 파랑과 익숙한 배치로 차분하게 안내합니다.',
    briefKo: '예: 전세대출 상담 준비 안내 페이지. 처음 상담받는 고객에게 준비 서류와 순서를 알리고 상담 예약으로 이끈다.',
    theme: 'corporate-blue',
    sections: ['nav.simple', 'hero.split', 'about.story', 'faq.accordion', 'cta.banner', 'footer.columns'],
    name: 'Banking and loan consultation',
    avoid: 'playful visuals, purple or pink gradients, promises about rates, limits, or approval',
  },
  {
    id: 'invest',
    nameKo: '투자·리츠 소식',
    whyKo: '색을 아낀 화면이라 글과 자료에 집중하게 합니다.',
    briefKo: '예: 투자자에게 보내는 분기 소식 페이지. 이번 분기에 한 일과 다음 일정을 알리고 문의를 받는다.',
    theme: 'clean-minimal',
    sections: ['nav.simple', 'hero.statement', 'about.story', 'faq.accordion', 'cta.banner', 'footer.columns'],
    name: 'Investment and REIT updates',
    avoid: 'playful visuals, implied guarantees of returns, decorative charts without real data',
  },
  {
    id: 'legal',
    nameKo: '법무·세무·감정평가',
    whyKo: '단정한 파랑과 넉넉한 여백으로 전문적인 인상을 줍니다.',
    briefKo: '예: 상속 등기 서류 안내 페이지. 처음 준비하는 고객에게 필요한 서류와 순서를 알리고 상담 문의를 받는다.',
    theme: 'corporate-blue',
    sections: ['nav.simple', 'hero.statement', 'about.story', 'faq.two-column', 'cta.card', 'footer.columns'],
    name: 'Legal, tax, and appraisal services',
    avoid: 'purple or pink gradients, exaggerated claims, implied guarantees of outcomes',
  },
  {
    id: 'public',
    nameKo: '공공기관·조합',
    whyKo: '누구나 읽기 쉬운 익숙한 배치와 또렷한 글자를 씁니다.',
    briefKo: '예: 재개발 조합 총회 참석 안내 페이지. 조합원에게 준비물과 참석 방법을 알리고 문의처를 안내한다.',
    theme: 'corporate-blue',
    sections: ['nav.simple', 'hero.statement', 'about.story', 'faq.accordion', 'cta.banner', 'footer.columns'],
    name: 'Public services and associations',
    avoid: 'ornate design, low contrast, motion effects, jargon where plain words work',
  },
  {
    id: 'education',
    nameKo: '강의·교육',
    whyKo: '친근한 색과 둥근 모양이 처음 배우는 사람의 부담을 덜어 줍니다.',
    briefKo: '예: 직장인을 위한 AI 입문 강의 안내 페이지. 배우는 내용과 진행 방식을 알리고 수강 신청을 받는다.',
    theme: 'pastel-playful',
    sections: ['nav.simple', 'hero.split', 'about.story', 'features.grid', 'faq.accordion', 'cta.card', 'footer.minimal'],
    name: 'Courses and education',
    avoid: 'complex jargon, dense text blocks, an unclear way to sign up',
  },
  {
    id: 'food',
    nameKo: '카페·음식점',
    whyKo: '자연스러운 흙색과 이끼색이 음식과 매장 사진을 편안하게 감쌉니다.',
    briefKo: '예: 동네 카페 소개 페이지. 대표 메뉴와 매장 분위기를 보여 주고 찾아오는 길을 알린다.',
    theme: 'nature-organic',
    sections: ['nav.centered', 'hero.split', 'about.story', 'faq.accordion', 'contact.channels', 'cta.banner', 'footer.minimal'],
    name: 'Cafes and restaurants',
    avoid: 'small food photo areas, hidden opening hours or directions',
  },
  {
    id: 'event',
    nameKo: '행사·설명회',
    whyKo: '굵은 테두리와 원색으로 날짜와 신청 버튼을 눈에 띄게 합니다.',
    briefKo: '예: 동네 플리마켓 안내 페이지. 즐길 거리와 참가 방법을 알리고 참가 신청을 받는다.',
    theme: 'neo-brutal',
    sections: ['nav.simple', 'hero.centered', 'about.story', 'faq.accordion', 'cta.banner', 'footer.minimal'],
    name: 'Events',
    avoid: 'a confusing sign-up path, date and place that are hard to find, fake urgency',
  },
  {
    id: 'personal',
    nameKo: '개인·업무 소개',
    whyKo: '무엇을 넣어도 무난한 흑백 화면이라 내 일이 먼저 보입니다.',
    briefKo: '예: 나의 업무 소개 페이지. 하는 일과 일하는 방식을 보여 주고 문의 방법을 알린다.',
    theme: 'clean-minimal',
    sections: ['nav.simple', 'hero.statement', 'about.story', 'faq.accordion', 'cta.banner', 'footer.minimal'],
    name: 'Personal and professional profile',
    avoid: 'generic corporate templates, buzzwords, inflated claims about experience',
  },
];
