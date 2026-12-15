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

export interface SiteData {
  themes: ThemeData[];
  sectionTypes: SectionTypeData[];
  kitHtml: string; // 테마 상세의 컴포넌트 시트
  defaults: { theme: string; sections: string[] };
}
