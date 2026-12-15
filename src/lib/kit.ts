// 컴포넌트 시트: 테마 하나의 글자·버튼·입력창·카드·색 면을 한 화면에 모아 보여 준다.
// 섹션과 같은 CSS(src/styles/sections.css)만 쓴다.
export const KIT_HTML = `
<section class="sec sec--tight">
  <div class="wrap stack stack--lg stack--fill">
    <div class="stack stack--sm">
      <span class="eyebrow">글자</span>
      <p class="t-display">큰 제목 Display 가나다 Aa 123</p>
      <p class="t-h2">섹션 제목 Headline 가나다 Aa 123</p>
      <p class="t-h3">작은 제목 Title 가나다 Aa 123</p>
      <p class="t-lead measure">리드 문단입니다. 제목 바로 아래에서 내용을 한두 문장으로 소개할 때 씁니다.</p>
      <p class="measure">본문입니다. 다람쥐 헌 쳇바퀴에 타고파. The quick brown fox jumps over the lazy dog. 0123456789</p>
      <p class="t-small muted">작은 글자와 보조 색입니다. 설명이나 날짜에 씁니다.</p>
      <p class="t-label">Label 라벨 · Button 버튼</p>
    </div>
    <hr class="divider" />
    <div class="stack stack--sm">
      <span class="eyebrow">버튼과 배지</span>
      <div class="row">
        <a class="btn btn--primary" href="#">주요 버튼</a>
        <a class="btn btn--secondary" href="#">보조 버튼</a>
        <a class="btn btn--primary btn--sm" href="#">작은 버튼</a>
        <a class="btn btn--secondary btn--sm" href="#">작은 보조</a>
      </div>
      <div class="row">
        <span class="badge">배지</span><span class="badge">새 기능</span>
        <span class="avatar">김</span><span class="avatar">이</span>
        <span class="ico ico--1"></span><span class="ico ico--2"></span><span class="ico ico--3"></span><span class="ico ico--4"></span><span class="ico ico--5"></span><span class="ico ico--6"></span>
      </div>
    </div>
    <hr class="divider" />
    <div class="stack stack--sm stack--fill">
      <span class="eyebrow">입력창</span>
      <div class="grid g3">
        <label class="field"><span>이름</span><input class="input" type="text" placeholder="홍길동" /></label>
        <label class="field"><span>이메일</span><input class="input" type="email" value="name@example.com" /></label>
        <label class="field"><span>종류</span><select class="input"><option>동아리</option><option>스터디</option></select></label>
      </div>
    </div>
    <hr class="divider" />
    <div class="stack stack--sm stack--fill">
      <span class="eyebrow">카드와 이미지 자리</span>
      <div class="grid g3">
        <article class="card feature"><span class="ico ico--1"></span><h3 class="t-h3">카드 제목</h3><p class="muted">카드 안의 설명 글입니다. 테두리, 그림자, 모서리를 확인하세요.</p></article>
        <blockquote class="card quote"><p>인용문 카드입니다. 후기나 강조하고 싶은 말을 담습니다.</p><footer class="person"><span class="avatar">박</span><div><strong>박하준</strong><span class="t-small muted">운영진</span></div></footer></blockquote>
        <div class="media" role="img" aria-label="이미지 자리"></div>
      </div>
    </div>
  </div>
</section>
<section class="sec sec--tight sec--alt"><div class="wrap stack stack--sm"><span class="eyebrow">보조 배경</span><h3 class="t-h3">구역을 나눌 때 쓰는 배경색</h3><p class="muted">surface-alt 위의 본문과 보조 글자입니다.</p><div class="row"><a class="btn btn--primary" href="#">주요 버튼</a><a class="btn btn--secondary" href="#">보조 버튼</a></div></div></section>
<section class="sec sec--tight sec--inverse"><div class="wrap stack stack--sm"><span class="eyebrow">반전 배경</span><h3 class="t-h3">강조할 구역에 쓰는 반전색</h3><p class="muted">inverse-surface 위의 본문과 보조 글자입니다.</p><div class="row"><a class="btn btn--primary" href="#">주요 버튼</a><a class="btn btn--secondary" href="#">보조 버튼</a></div></div></section>
<section class="sec sec--tight on-primary"><div class="wrap stack stack--sm"><span class="eyebrow">주요 색 배경</span><h3 class="t-h3">primary 색으로 채운 면</h3><p class="muted">on-primary 글자색을 확인하세요.</p><div class="row"><a class="btn btn--primary" href="#">주요 버튼</a><a class="btn btn--secondary" href="#">보조 버튼</a></div></div></section>
`.trim();
