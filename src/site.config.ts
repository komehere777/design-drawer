// 사이트 이름과 기본값. 이름을 바꾸려면 여기만 고치면 된다.
export const SITE = {
  name: '디자인 서랍',
  // 만든 곳. 꼬리말에 쓴다.
  org: 'Wisdom Build',
  tagline: '마음에 드는 디자인을 골라 AI에게 그대로 전달하세요',
  description:
    '웹사이트 테마와 섹션 디자인을 골라 DESIGN.md와 프롬프트로 복사하는 학생용 디자인 갤러리입니다.',
};

// 테마 미리보기에 쓰는 표준 샘플 페이지이자 빌더의 처음 구성.
export const DEFAULT_SECTIONS = [
  'nav.simple',
  'hero.split',
  'proof.logos',
  'features.grid',
  'testimonials.cards',
  'pricing.three-tier',
  'faq.accordion',
  'cta.banner',
  'footer.columns',
];

export const DEFAULT_THEME = 'clean-minimal';

// 테마 카드 썸네일에는 위쪽 몇 개만 보여 준다.
export const THUMB_SECTIONS = ['nav.simple', 'hero.split', 'features.grid'];

// 미리보기에 처음 보여 줄 예시 문구 주제. 섹션 HTML에 들어 있는 문구가 이 주제다.
export const DEFAULT_SAMPLE = 'moa';
// 고른 주제를 브라우저에 기억해 두는 이름. 미리보기 iframe도 같은 값을 읽는다.
export const SAMPLE_STORE = 'design-drawer:sample';
