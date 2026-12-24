import type { Industry } from './industries';

// 빌드와 브라우저가 함께 쓰는 데이터 모양(/data.json).
export interface ThemeData {
  id: string;
  name: string;
  description: string;
  nameKo: string;
  summaryKo: string;
  bestFor: string;
  tags: string[];
  mode: 'light' | 'dark';
  fontLinks: string[];
  vars: Record<string, string>;
  palette: string[];
  designMd: string;
}

export interface VariantData {
  id: string;
  name: string;
  nameKo: string;
  descKo: string;
  spec: string;
  html: string;
}

export interface SectionTypeData {
  id: string;
  name: string;
  nameKo: string;
  descKo: string;
  variants: VariantData[];
}

export interface SampleData {
  id: string;
  nameKo: string;
  descKo: string;
  visual: 'app' | 'media'; // 히어로 그림: 앱 화면 모형 또는 사진 자리 표시
  briefKo: string; // 빌더의 "어떤 사이트인가요?" 칸에 보여 줄 예시
  strings: Record<string, string>; // 원래 문구 → 이 주제의 문구. 기본 주제는 비어 있다
}

export interface SiteData {
  themes: ThemeData[];
  sectionTypes: SectionTypeData[];
  samples: SampleData[];
  industries: Industry[];
  kitHtml: string; // 테마 상세의 컴포넌트 시트
  defaults: { theme: string; sections: string[]; sample: string };
}
