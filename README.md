# 디자인 서랍

학생이 웹사이트 **테마**와 **섹션 디자인**을 고르면, AI 도구에 그대로 붙여 넣을 수 있는 `DESIGN.md`와 프롬프트를 만들어 주는 정적 사이트입니다. [getdesign.md](https://getdesign.md/)의 방식(디자인 예시 → DESIGN.md 복사)에 섹션 단위 선택과 조합 빌더를 더했습니다.

- 테마 12개 × 섹션 12종(종류마다 배치 3개, 모두 36개)을 자유롭게 조합합니다.
- 화면은 한국어, 복사되는 DESIGN.md와 프롬프트는 영어입니다. 결과물은 한국어 사이트로 나오도록 지시가 들어 있습니다.
- 내보내는 DESIGN.md는 [google-labs-code/design.md](https://github.com/google-labs-code/design.md) 스펙(alpha)을 따릅니다.
- 테마와 섹션은 모두 이 저장소에서 직접 만든 것으로, 실제 브랜드를 본뜬 것이 없습니다.

## 실행

Node 22 이상이 필요합니다.

```bash
npm install
npm run dev          # 개발 서버 (http://localhost:4321)
npm run build        # dist/에 정적 파일 생성
npm run preview      # 빌드 결과 확인
```

검사:

```bash
npm test             # 토큰 계약, 색 대비(WCAG AA), 프롬프트 조립 테스트
npm run check        # 타입 검사
npm run lint:design  # 빌드된 DESIGN.md를 공식 검사기로 검사 (build 다음에 실행)
```

## 페이지

| 경로 | 내용 |
|---|---|
| `/` | 소개와 사용 순서 |
| `/themes/` | 테마 목록, 분위기 태그로 거르기 |
| `/themes/<id>/` | 페이지 미리보기, 컴포넌트 시트, DESIGN.md 복사·내려받기 |
| `/themes/<id>/DESIGN.md` | 파일 그대로. AI 도구에 주소로 넘길 수도 있습니다 |
| `/sections/` | 섹션 카탈로그. 테마를 바꿔 가며 볼 수 있고 섹션별 프롬프트를 복사합니다 |
| `/builder/` | 테마 1개 + 섹션 구성 → 실시간 미리보기 → 프롬프트 복사 |
| `/guide/` | 학생용 사용법 |

빌더의 선택 상태는 주소의 `#t=테마&s=섹션,섹션&i=업종` 부분에(업종은 골랐을 때만) 들어 있어서, 주소를 공유하면 같은 구성이 열립니다.

모든 페이지의 내비게이션 오른쪽에 사이트 주소가 적힌 버튼이 있습니다. 누르면 큰 QR 코드와 주소가 뜨므로 수업 화면에 띄워 두면 학생이 휴대폰으로 바로 열 수 있습니다. "지금 보는 화면"을 고르면 빌더 구성까지 담긴 주소의 QR이 됩니다.

## 구조

테마와 섹션을 분리한 것이 핵심입니다. 섹션의 HTML과 CSS는 색이나 크기를 직접 쓰지 않고 테마 토큰(CSS 변수)만 참조하므로, 테마를 하나 추가하면 모든 섹션에, 섹션을 하나 추가하면 모든 테마에 바로 적용됩니다.

```
src/content/themes/*.md      테마 = DESIGN.md 원본 (프런트매터: 토큰, 본문: 영어 설명)
src/content/sections/*.yaml  섹션 종류별 파일 (변형마다 미리보기 HTML + 영어 구성 명세)
src/content/samples/*.yaml   미리보기 예시 문구의 주제(업종)별 표
src/lib/sample.ts            예시 문구 바꿔 끼우기
src/styles/sections.css      섹션 미리보기 스타일. 토큰 변수만 사용
src/lib/schema.ts            토큰 계약(모든 테마가 정의해야 하는 값)
src/lib/tokens.ts            토큰 → CSS 변수
src/lib/design-md.ts         테마 파일 → 내보낼 DESIGN.md
src/lib/industries.ts        업종별 추천 테마·섹션 (빌더의 "업종으로 추천받기")
src/lib/prompt.ts            프롬프트 조립 (빌더·테마·섹션용)
src/lib/partials.ts          모든 DESIGN.md에 공통으로 들어가는 문단 (한글 타이포, 반응형, 접근성)
src/pages/preview.astro      미리보기 전용 페이지. iframe으로 불러 씁니다
src/pages/data.json.ts       테마·섹션 전체 데이터. 미리보기와 빌더가 읽습니다
src/scripts/builder.ts       빌더 동작
src/site.config.ts           사이트 이름, 기본 테마, 기본 섹션 구성
```

## 테마 추가하기

1. `src/content/themes/`의 파일 하나를 복사해 새 이름으로 저장합니다. 파일 이름이 주소(`/themes/<파일이름>/`)가 됩니다.
2. 프런트매터의 토큰을 바꿉니다. `colors`, `typography`, `rounded`, `spacing`, `motion`, `components`는 DESIGN.md 스펙의 키이고 그대로 내보내집니다.
3. `site:` 아래는 이 사이트 전용입니다(내보낼 때 빠집니다).
   - `nameKo`, `summaryKo`, `bestFor`, `tags`, `mode`, `order`: 목록에 보이는 정보. `밝은`/`어두운` 태그는 `mode`에서 자동으로 붙습니다.
   - `fontLinks`: 글꼴 CSS 주소. 무료(OFL) 글꼴만 쓰세요.
   - `style`: 스펙에 없는 표현 값(테두리 두께, 그림자, 배경 무늬 등). 본문에서 `{{style.shadowCard}}`처럼 쓰면 내보낼 때 값으로 바뀝니다.
4. 본문은 영어로, 스펙이 정한 순서의 `##` 제목 10개를 모두 씁니다: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts.
5. `npm test`를 실행합니다. 필수 토큰이 빠졌거나, 글자와 배경의 대비가 4.5:1에 못 미치거나, 본문 형식이 어긋나면 어디가 문제인지 알려 줍니다.

본문에서 쓸 수 있는 자리표시자: `{{fontLinks}}`, `{{style.<키>}}`, `{{partial:korean-typography}}`, `{{partial:responsive}}`, `{{partial:accessibility}}`.

## 섹션 추가하기

- **기존 종류에 배치 추가:** `src/content/sections/<종류>.yaml`의 `variants`에 항목을 더합니다. `spec`은 AI에게 전달되는 영어 설명이고(레이아웃과 내용만 적고 색·글꼴은 적지 않습니다), `html`은 미리보기용 마크업입니다.
- **새 종류 추가:** 같은 폴더에 YAML 파일을 새로 만듭니다. `order`가 목록 순서입니다.
- 마크업은 `sections.css`의 기존 클래스(`.wrap`, `.sec`, `.split`, `.grid`, `.card`, `.btn`, `.t-h2` 등)를 조합해 만들고, 새 스타일이 필요하면 `sections.css`에 **토큰 변수만 써서** 추가합니다. HTML에 색 값이나 `style=` 속성을 쓰면 테스트가 실패합니다.
- 높이에 `vh` 단위를 쓰지 마세요. 미리보기 틀이 내용 높이에 맞춰 늘어나기 때문에 무한히 커집니다.

## 예시 내용(업종) 추가하기

미리보기에 채워 넣는 문구는 업종별로 바꿔 볼 수 있습니다(서비스·앱, 카페, 포트폴리오, 축제 …). 화면의 "예시 내용" 목록에서 고르며, 고른 값은 그 브라우저에 저장되어 모든 미리보기에 적용됩니다. **복사되는 프롬프트에는 들어가지 않습니다.** 실제 문구는 빌더의 "어떤 사이트인가요?"에 쓴 설명으로 AI가 씁니다.

- 섹션 HTML(`src/content/sections/*.yaml`)에는 기본 주제(모임 관리 서비스 "모아")의 문구가 들어 있습니다.
- 다른 주제는 `src/content/samples/<id>.yaml`에 "원래 문구 → 바꿀 문구" 표로 둡니다. 태그는 건드리지 않고 글자만 바꿉니다.

새 주제를 만들려면 기존 파일 하나를 복사해 `order`, `nameKo`, `descKo`, `briefKo`와 오른쪽 값들을 고칩니다. 지켜야 할 것은 테스트가 확인합니다: 모든 문구에 값이 있을 것, 원문보다 지나치게 길지 않을 것(1.25배 또는 +3자), `<`, `>`, `"`, 날것의 `&`를 쓰지 않을 것. 섹션에 문구를 추가하거나 고쳤다면 모든 주제 파일에도 같은 키를 넣어야 하며, 빠뜨리면 빌드가 빠진 문구를 알려 줍니다.

미리보기 주소에 `&c=<id>`를 붙이면 저장된 값과 상관없이 그 주제로 보입니다.

## 업종 추천 추가하기

`src/lib/industries.ts`의 목록에 항목을 더합니다. 테마와 섹션 id가 실제로 있는지는 테스트가 확인합니다. 후기, 신뢰 로고·통계, 가격표, 갤러리는 실제 자료가 있어야 채워지므로 추천에 넣지 않습니다. 업종별 분위기와 피할 점은 [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)(MIT)을 참고했고, 라이선스는 `THIRD_PARTY_NOTICES.md`에 있습니다.

## 배포

서버나 데이터베이스는 없습니다. `npm run build`가 만든 `dist/`만 있으면 됩니다.

### 내 서버 (Docker + Nginx Proxy Manager)

```bash
npm run deploy     # = docker compose up -d --build
```

- `Dockerfile`이 사이트를 빌드해 nginx 이미지에 담고, `docker-compose.yml`이 `design-drawer` 컨테이너로 띄웁니다. 설정은 `deploy/nginx.conf`에 있습니다.
- 컨테이너는 호스트 포트를 열지 않고 `nginx-proxy-manager` 네트워크에만 붙습니다. 공개하려면 Nginx Proxy Manager에서 Proxy Host를 하나 추가합니다: 도메인 → `http://design-drawer:80`, SSL 인증서 발급.
- 내용을 고친 뒤에는 같은 명령을 다시 실행하면 새 이미지로 교체됩니다. 이미지 안에 파일이 들어 있어서 이 폴더를 옮기거나 지워도 떠 있는 사이트는 그대로입니다.
- 내리기: `docker compose down`

### GitHub Pages

`main` 브랜치에 푸시하면 `.github/workflows/deploy.yml`이 타입 검사, 테스트, 빌드, DESIGN.md 검사를 거쳐 GitHub Pages에 올립니다. 주소와 하위 경로(`/<저장소>/`)는 워크플로가 Pages 설정에서 받아 오므로 따로 적을 것이 없습니다. 저장소 Settings → Pages의 Source가 "GitHub Actions"여야 합니다.

### 다른 정적 호스팅

`dist/`를 Cloudflare Pages, Netlify 등에 올려도 됩니다. 하위 경로에 올릴 때는 경로를 알려 줘야 합니다.

```bash
SITE_BASE=/<경로>/ npm run build
```

## 알아 둘 점

- 빌더에서는 섹션 종류마다 하나만 넣을 수 있습니다(예: 기능 소개 섹션 두 개는 불가).
- 미리보기 글꼴은 Google Fonts와 jsDelivr에서 불러오므로 인터넷 연결이 필요합니다.
- 글래스 소프트 테마는 `npm run lint:design`에서 대비 경고가 나옵니다. 공식 검사기가 반투명 색을 배경과 합성하지 않고 계산하기 때문이며, 합성해서 계산하는 `npm test`의 대비 검사는 통과합니다.
- `npm audit`가 알리는 항목은 Astro가 빌드 때 쓰는 패키지(svgo 계열)에 관한 것으로, 배포되는 정적 파일에는 포함되지 않습니다.
