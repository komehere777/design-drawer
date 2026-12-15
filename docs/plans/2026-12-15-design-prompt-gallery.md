# 학생용 디자인 선택·프롬프트 복사 사이트 (getdesign.md 방식)

## Context

학생들이 AI로 웹사이트를 만들 때 디자인을 말로 설명하지 못해 결과물이 비슷비슷해진다. getdesign.md처럼 디자인 예시를 보여 주고, 고른 디자인의 DESIGN.md나 프롬프트를 복사해 자기 사이트 생성에 바로 쓰게 하려는 것이 목적이다. 저장소는 현재 비어 있다(커밋 1개, 파일 없음).

조사에서 확인한 것:
- getdesign.md는 "브랜드 1개 = DESIGN.md 1개" 구조이고, 섹션(히어로·내비·가격표) 단위 선택은 없다. 포맷은 Google Labs 공개 스펙(`google-labs-code/design.md`, Apache-2.0)이다.
- 섹션 단위로 "AI용 프롬프트 복사"를 주는 곳은 21st.dev인데 React/shadcn 전용이고 무료 복사 횟수에 제한이 있다.
- 타 사이트 디자인을 모은 `motionsites-prompt-collection`은 DMCA로 차단됐다. 콘텐츠는 직접 만든다.

사용자가 정한 방향:
- 테마는 **오리지널 스타일 계열**로 직접 작성한다(브랜드 복제 없음, 무료 폰트만).
- 화면은 **갤러리 + 빌더** 둘 다 만든다.
- **화면은 한국어, 복사되는 DESIGN.md와 프롬프트는 영어**로 한다.
- **Astro 정적 사이트**로 만든다(백엔드 없음).

## 핵심 설계: 테마와 섹션의 분리

섹션 HTML/CSS를 테마 토큰(CSS 변수)으로만 작성한다. 그러면 테마 12개와 섹션 변형 36개만 만들어도 432가지 조합이 모두 실시간으로 미리보기되고, 프롬프트도 같은 데이터에서 조립된다.

```
테마(.md: 토큰 + 영어 DESIGN.md 본문) ──┐
                                        ├─→ 미리보기 iframe (CSS 변수 주입 + 섹션 HTML 이어 붙이기)
섹션 변형(.html + 영어 구성 명세) ──────┤
                                        └─→ 프롬프트 조립 (DESIGN.md + 페이지 구성 + 작성 규칙)
```

## 콘텐츠 모델

**테마** `src/content/themes/<id>.md`
- 프런트매터는 DESIGN.md 스펙 키(`version`, `name`, `description`, `colors`, `typography`, `rounded`, `spacing`, `components`)를 그대로 쓴다. 사이트 전용 정보(한국어 이름, 한 줄 설명, 태그, 폰트 로드 URL, 다크 여부)는 `site:` 키 아래에 두고 내보낼 때 제거한다.
- 본문은 영어 DESIGN.md다: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Do's and Don'ts, Responsive Behavior. 한글 본문 폰트 규칙(Pretendard, Noto Sans/Serif KR 등 OFL 폰트)을 Typography에 넣는다.
- 테마가 색만 다른 복제품이 되지 않도록 토큰 계약에 테두리 두께, 그림자 방식, 제목 굵기·자간·대소문자, 버튼 모양을 포함한다.
- `src/content.config.ts`의 Zod 스키마로 필수 토큰을 강제한다. 토큰이 빠지면 빌드가 실패한다.

**섹션** `src/content/sections/<type>/<variant>.md` + 같은 이름의 `.html`
- `.md` 프런트매터: `type`, 한국어 이름·설명, 영어 `spec`(레이아웃, 콘텐츠 슬롯, 반응형 동작을 서술한 프롬프트용 명세).
- `.html`: 미리보기용 마크업. 스타일은 `src/preview/sections.css` 한 파일에 CSS 변수만으로 작성한다(Tailwind 미사용, 변형별 클래스 접두사).
- 샘플 문구는 가상의 서비스에 대한 한국어 문구를 쓴다. 이미지는 외부 사진 없이 토큰 색을 쓰는 CSS/SVG 자리표시자로 둔다.

**v1 분량**
- 테마 12개: 클린 미니멀, 웜 에디토리얼, 네오 브루탈리즘, 글래스 소프트, 터미널, 파스텔 플레이풀, 시네마틱 다크, 스위스 타이포, 레트로 Y2K, 코퍼레이트 블루, 네이처 오가닉, 벤토 테크.
- 섹션 12종 × 변형 3개 = 36개: 내비게이션, 히어로, 신뢰 로고·통계, 기능 소개, 소개(About), 갤러리·포트폴리오, 후기, 가격표, FAQ, 문의 폼, CTA, 푸터.
- 버튼·카드·입력창·배지 같은 요소 단위는 테마 상세의 "컴포넌트 시트"로 보여 준다.

## 페이지

| 경로 | 내용 |
|---|---|
| `/` | 소개, 3단계 사용법, 대표 테마, 빌더로 가는 버튼 |
| `/themes` | 테마 카드 그리드(축소 라이브 미리보기, 팔레트, 태그 필터) |
| `/themes/[id]` | 전체 페이지 미리보기(데스크톱/모바일 전환), 토큰 시각화와 컴포넌트 시트, DESIGN.md 복사·다운로드, "이 테마로 빌더 열기" |
| `/sections` | 종류별 섹션 카탈로그. 상단 테마 선택기로 전체 미리보기 스킨 교체, 섹션별 프롬프트 복사 |
| `/builder` | 테마 1개 선택 → 섹션 켜기/끄기·순서 변경·변형 선택 → 전체 페이지 실시간 미리보기 → 출력 탭(프롬프트 / DESIGN.md / 페이지 구성) 복사·다운로드 |
| `/guide` | 도구별 사용법(Claude Code·Cursor는 프로젝트 루트에 DESIGN.md 저장, ChatGPT·v0·Lovable은 프롬프트 붙여넣기) |

빌더 추가 기능: 사이트 주제 한 줄 입력과 대상 스택 선택(HTML/CSS, Tailwind, React)이 프롬프트에 반영된다. 선택 상태는 URL 해시에 저장해서 수업 중 링크로 공유할 수 있게 한다.

## 주요 파일

- `src/content.config.ts`: 테마·섹션 컬렉션과 Zod 스키마(토큰 계약).
- `src/lib/tokens.ts`: `themeToCssVars(theme)`. 토큰을 `--color-*`, `--font-*`, `--radius-*`, `--shadow-*` 등으로 변환한다.
- `src/lib/preview.ts`: `buildSrcdoc(theme, sections)`. 폰트 링크, 변수, `sections.css`, 섹션 HTML을 합쳐 iframe `srcdoc`을 만든다. 사이트 본체 CSS와 격리된다.
- `src/lib/prompt.ts`: `buildDesignMd(theme)`, `buildPageSpec(sections)`, `buildPrompt({theme, sections, stack, brief})`. 순수 함수로 두어 빌드 시점(테마 상세)과 브라우저(빌더)가 함께 쓴다.
- `src/components/PreviewFrame.astro`: 축소 썸네일과 지연 로딩(IntersectionObserver)을 처리한다.
- `src/scripts/builder.ts`: 빌더 상태(바닐라 TS), URL 해시 동기화, 클립보드 복사, 파일 다운로드. UI 프레임워크는 추가하지 않는다.
- `src/pages/…`: 위 표의 페이지.

## 구현 순서

1. 승인된 이 계획을 `docs/plans/2026-12-15-design-prompt-gallery.md`로 저장한다(전역 지침).
2. `google-labs-code/design.md`의 `docs/spec.md`를 읽고 프런트매터 키와 커스텀 토큰 허용 범위를 확정한다. 검증 CLI(`@google/design.md lint`)가 실제로 있는지도 이때 확인한다. 지금까지는 2차 출처로만 확인했다.
3. Astro 프로젝트를 만들고 수직 한 줄을 먼저 완성한다: 토큰 계약, 테마 2개(밝은 것 1, 어두운 것 1), 섹션 3개(내비·히어로·푸터), 미리보기 iframe. 두 테마가 같은 섹션에서 확실히 다르게 보이는지 여기서 검증한다.
4. `prompt.ts`와 빌더 페이지를 만든다.
5. 테마 12개, 섹션 36개로 콘텐츠를 채운다.
6. 갤러리(`/themes`, `/themes/[id]`, `/sections`), 홈, 가이드를 만들고 모바일·키보드 접근성을 다듬는다.
7. 테스트와 README(테마·섹션 추가 방법)를 작성한다.

배포 설정(GitHub Pages 워크플로 등)은 호스팅을 정한 뒤 추가한다. `dist/`는 어느 정적 호스팅에도 올릴 수 있다.

## 검증

- `npm run build`와 `astro check`가 통과하는지 확인한다. 토큰이 빠진 테마를 임시로 만들어 빌드가 실패하는지도 본다.
- Vitest: `prompt.ts`(내보낸 DESIGN.md에 `site:` 키가 없고 선택한 섹션이 순서대로 들어가는지), `tokens.ts`, 테마별 본문/배경·버튼 색 쌍의 WCAG AA 대비.
- 2단계에서 CLI가 확인되면 내보낸 DESIGN.md 12개에 lint를 돌린다.
- `npm run dev`로 띄워 브라우저에서 확인한다: 테마 12개 × 표준 샘플 페이지 스크린샷, 빌더에서 테마 교체·섹션 순서 변경·변형 교체가 미리보기와 프롬프트에 반영되는지, 복사·다운로드, URL 해시 복원, 모바일 폭.
- 실사용 검증: 빌더가 만든 프롬프트 2~3개를 실제로 AI에 넣어 생성된 페이지가 미리보기와 같은 인상인지 비교하고, 어긋나는 부분은 섹션 `spec`과 DESIGN.md 문구를 고친다.
