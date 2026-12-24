// 빌더: 테마 1개와 섹션 구성을 고르면 미리보기와 프롬프트가 함께 바뀐다.
// 상태는 URL 해시(테마·섹션)와 localStorage(사이트 설명·만들 방식)에 둔다.
import { buildPrompt, DEFAULT_STACK, STACKS, type StackId } from '../lib/prompt';
import { decodeSelection, encodeSelection, toPromptSections, type PreviewFocus } from '../lib/selection';
import type { SiteData } from '../lib/types';
import { copyText, downloadText, flash } from './common';
import { setupFrame } from './frames';

const root = document.querySelector<HTMLElement>('[data-builder]')!;
const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
const data: SiteData = await (await fetch(root.dataset.dataUrl!)).json();
const brief = $<HTMLTextAreaElement>('[data-brief]');
const industrySelect = $<HTMLSelectElement>('[data-industry]');
const sampleSelect = $<HTMLSelectElement>('[data-sample-picker]');
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

interface State {
  theme: string;
  order: string[]; // 섹션 종류 전체, 화면에 보이는 순서
  on: Set<string>;
  variant: Record<string, string>;
  brief: string;
  stack: StackId;
  industry?: string;
}

const STORE = 'design-drawer:builder';

function fromSelection(query: string): Pick<State, 'theme' | 'order' | 'on' | 'variant' | 'industry'> {
  const sel = decodeSelection(query, data);
  const variant: Record<string, string> = Object.fromEntries(data.sectionTypes.map((t) => [t.id, t.variants[0].id]));
  const picked: string[] = [];
  for (const key of sel.sections) {
    const [type, v] = key.split('.');
    if (picked.includes(type)) continue; // 한 종류는 한 번만
    picked.push(type);
    variant[type] = v;
  }
  // 켠 섹션은 고른 순서대로, 끈 섹션은 원래 순서에서 가장 가까운 앞 섹션 뒤에 둔다.
  const order = [...picked];
  const canonical = data.sectionTypes.map((t) => t.id);
  for (const type of canonical) {
    if (order.includes(type)) continue;
    const before = canonical.slice(0, canonical.indexOf(type)).reverse().find((t) => order.includes(t));
    order.splice(before ? order.indexOf(before) + 1 : 0, 0, type);
  }
  return { theme: sel.theme, order, on: new Set(picked), variant, industry: sel.industry };
}

function loadSaved(): { brief: string; stack: StackId } {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? '{}');
    return { brief: typeof s.brief === 'string' ? s.brief : '', stack: s.stack in STACKS ? s.stack : DEFAULT_STACK };
  } catch {
    return { brief: '', stack: DEFAULT_STACK };
  }
}

const state: State = { ...fromSelection(location.hash), ...loadSaved() };

const selection = () => ({ theme: state.theme, sections: state.order.filter((t) => state.on.has(t)).map((t) => `${t}.${state.variant[t]}`), industry: state.industry });
const currentIndustry = () => data.industries.find((i) => i.id === state.industry);
const currentTheme = () => data.themes.find((t) => t.id === state.theme)!;
const prompt = () =>
  buildPrompt({ themeName: currentTheme().name, designMd: currentTheme().designMd, sections: toPromptSections(data, selection().sections), stack: state.stack, brief: state.brief, industry: currentIndustry() });

// ── 미리보기 ─────────────────────────────────────
const frame = setupFrame($('[data-pf]'));
let frameReady = false;
frame.frame.src = `${root.dataset.previewUrl}?${encodeSelection(selection())}`;
window.addEventListener('message', (e) => {
  if (e.source !== frame.frame.contentWindow || e.data?.type !== 'dd:ready') return;
  frameReady = true;
  postPreview();
});
/** focus를 주면 미리보기가 그 섹션으로 이동해 바뀐 곳을 강조한다. 미리보기 탭이 가려져 있으면 그냥 다시 그리기만 한다. */
function postPreview(focus?: PreviewFocus) {
  if (!frameReady) return;
  const shown = !$('[data-pane="preview"]').hidden;
  frame.frame.contentWindow!.postMessage({ type: 'dd:render', ...selection(), focus: shown ? focus : undefined }, location.origin);
}

// ── 그리기 ───────────────────────────────────────
function renderThemes() {
  $('[data-themes]').innerHTML = data.themes
    .map(
      (t) => `<button type="button" data-theme="${t.id}" aria-pressed="${t.id === state.theme}" title="${esc(t.summaryKo)}">
        <span class="dots" aria-hidden="true">${t.palette.map((c) => `<i style="background:${esc(c)}"></i>`).join('')}</span>${esc(t.nameKo)}</button>`,
    )
    .join('');
}

function renderSections() {
  $('[data-sections]').innerHTML = state.order
    .map((typeId, i) => {
      const type = data.sectionTypes.find((t) => t.id === typeId)!;
      const on = state.on.has(typeId);
      return `<div class="srow" data-type="${typeId}"${on ? '' : ' data-off'}>
        <div class="srow-top">
          <label><input type="checkbox" data-toggle${on ? ' checked' : ''} />${esc(type.nameKo)}</label>
          <div class="mv">
            <button type="button" data-move="-1" aria-label="${esc(type.nameKo)} 위로"${i === 0 ? ' disabled' : ''}>▲</button>
            <button type="button" data-move="1" aria-label="${esc(type.nameKo)} 아래로"${i === state.order.length - 1 ? ' disabled' : ''}>▼</button>
          </div>
        </div>
        <div class="vars" role="group" aria-label="${esc(type.nameKo)} 배치">
          ${type.variants.map((v) => `<button type="button" data-variant="${v.id}" aria-pressed="${v.id === state.variant[typeId]}" title="${esc(v.descKo)}">${esc(v.nameKo)}</button>`).join('')}
        </div>
      </div>`;
    })
    .join('');
}

function renderIndustry() {
  const industry = currentIndustry();
  industrySelect.value = industry?.id ?? '';
  $('[data-industry-note]').textContent = industry
    ? `추천 테마는 ${data.themes.find((t) => t.id === industry.theme)!.nameKo}. ${industry.whyKo} 아래에서 자유롭게 바꾸세요.`
    : '고르면 어울리는 테마와 섹션으로 바뀝니다. 건너뛰고 직접 골라도 됩니다.';
  const sample = data.samples.find((s) => s.id === sampleSelect.value);
  brief.placeholder = industry?.briefKo ?? sample?.briefKo ?? '';
}

function renderOutput() {
  $('[data-out="prompt"]').textContent = prompt();
  $('[data-out="design"]').textContent = currentTheme().designMd;
}

/** 상태가 바뀔 때마다 부른다. */
function update(parts: { themes?: boolean; sections?: boolean } = {}, focus?: PreviewFocus) {
  if (parts.themes) renderThemes();
  if (parts.sections) renderSections();
  renderIndustry();
  renderOutput();
  postPreview(focus);
  history.replaceState(null, '', `#${encodeSelection(selection())}`);
  localStorage.setItem(STORE, JSON.stringify({ brief: state.brief, stack: state.stack }));
}

// ── 조작 ─────────────────────────────────────────
industrySelect.addEventListener('change', () => {
  const industry = data.industries.find((i) => i.id === industrySelect.value);
  // 업종을 지우면 지금 고른 테마와 섹션은 그대로 둔다.
  if (industry) Object.assign(state, fromSelection(encodeSelection({ theme: industry.theme, sections: industry.sections, industry: industry.id })));
  else state.industry = undefined;
  update({ themes: true, sections: true });
});

$('[data-themes]').addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-theme]');
  if (!btn) return;
  state.theme = btn.dataset.theme!;
  update({ themes: true });
});

$('[data-sections]').addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  const type = target.closest<HTMLElement>('[data-type]')?.dataset.type;
  if (!type) return;
  const variant = target.closest<HTMLElement>('[data-variant]');
  const move = target.closest<HTMLElement>('[data-move]');
  if (variant) {
    state.variant[type] = variant.dataset.variant!;
  } else if (move) {
    const from = state.order.indexOf(type);
    const to = from + Number(move.dataset.move);
    if (to < 0 || to >= state.order.length) return;
    state.order.splice(to, 0, state.order.splice(from, 1)[0]);
  } else {
    return;
  }
  // 켜져 있는 섹션이면 미리보기가 그 섹션을 따라가게 한다.
  update({ sections: true }, state.on.has(type) ? { type, action: variant ? 'change' : 'move' } : undefined);
  // 다시 그린 뒤에도 누른 버튼에 초점이 남게 한다.
  const again = move ? `[data-type="${type}"] [data-move="${move.dataset.move}"]` : `[data-type="${type}"] [data-variant="${variant!.dataset.variant}"]`;
  const el = root.querySelector<HTMLButtonElement>(again);
  (el && !el.disabled ? el : root.querySelector<HTMLElement>(`[data-type="${type}"] [data-move]:not(:disabled)`))?.focus();
});

$('[data-sections]').addEventListener('change', (e) => {
  const box = e.target as HTMLInputElement;
  if (!box.matches('[data-toggle]')) return;
  const type = box.closest<HTMLElement>('[data-type]')!.dataset.type!;
  if (box.checked) state.on.add(type);
  else state.on.delete(type);
  update({ sections: true }, { type, action: box.checked ? 'add' : 'remove' });
  root.querySelector<HTMLElement>(`[data-type="${type}"] [data-toggle]`)?.focus();
});

$('[data-reset]').addEventListener('click', () => {
  Object.assign(state, fromSelection(`t=${state.theme}`));
  update({ sections: true });
});

brief.value = state.brief;
brief.addEventListener('input', () => {
  state.brief = brief.value;
  update();
});

root.querySelectorAll<HTMLInputElement>('input[name="stack"]').forEach((radio) => {
  radio.checked = radio.value === state.stack;
  radio.addEventListener('change', () => {
    state.stack = radio.value as StackId;
    update();
  });
});

// 보기 전환(미리보기 / 프롬프트 / DESIGN.md)
const view = $('[data-view]');
const device = $('[data-device]');
view.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-v]');
  if (!btn) return;
  for (const b of view.querySelectorAll('button')) b.setAttribute('aria-selected', String(b === btn));
  root.querySelectorAll<HTMLElement>('[data-pane]').forEach((p) => (p.hidden = p.dataset.pane !== btn.dataset.v));
  device.hidden = btn.dataset.v !== 'preview';
  samplePick.hidden = btn.dataset.v !== 'preview';
});

// 예시 내용을 바꾸면 "어떤 사이트인가요?" 칸의 예시도 그 주제로 바꾼다. 업종을 골랐으면 업종 예시가 먼저다. (미리보기는 iframe이 스스로 다시 그린다.)
const samplePick = $<HTMLElement>('.samplepick');
sampleSelect.addEventListener('change', renderIndustry);

device.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-w]');
  if (!btn) return;
  for (const b of device.querySelectorAll('button')) b.setAttribute('aria-selected', String(b === btn));
  frame.setWidth(Number(btn.dataset.w));
});

root.querySelector('.bbar')!.addEventListener('click', async (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
  if (!btn) return;
  if (btn.dataset.act === 'copy') flash(btn, (await copyText(prompt())) ? '복사했어요' : '복사하지 못했어요');
  if (btn.dataset.act === 'link') flash(btn, (await copyText(location.href)) ? '링크를 복사했어요' : '복사하지 못했어요');
  if (btn.dataset.act === 'download') {
    downloadText('DESIGN.md', currentTheme().designMd);
    flash(btn, '내려받았어요');
  }
});

// 다른 사람이 보낸 링크를 같은 탭에 붙여 넣었을 때
window.addEventListener('hashchange', () => {
  Object.assign(state, fromSelection(location.hash));
  update({ themes: true, sections: true });
});

update({ themes: true, sections: true });
