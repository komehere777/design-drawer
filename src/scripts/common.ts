// 모든 페이지에서 쓰는 동작: 미리보기 틀, 복사 버튼, 내려받기 버튼, 탭.
import { setupAllFrames } from './frames';
import { copyText, flash } from './clipboard';
import './share';
import { SAMPLE_STORE } from '../site.config';

export { copyText, flash };

setupAllFrames();

export function downloadText(filename: string, text: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

// <button data-copy="#요소"> : 그 요소의 글자를 복사한다.
document.addEventListener('click', async (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-copy]');
  if (!btn) return;
  const source = document.querySelector(btn.dataset.copy!);
  if (!source) return;
  const ok = await copyText(source.textContent ?? '');
  flash(btn, ok ? '복사했어요' : '복사하지 못했어요');
});

// 탭: <div class="tabs" data-tabs> 안의 button[data-tab="id"]가 #id 패널을 보여 준다.
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((tabs) => {
  const buttons = [...tabs.querySelectorAll<HTMLButtonElement>('button[data-tab]')];
  const show = (id: string) => {
    for (const b of buttons) {
      const on = b.dataset.tab === id;
      b.setAttribute('aria-selected', String(on));
      const panel = document.getElementById(b.dataset.tab!);
      if (panel) panel.hidden = !on;
    }
  };
  tabs.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-tab]');
    if (b) show(b.dataset.tab!);
  });
});

// 예시 내용 고르기: 값은 브라우저에 저장하고, 미리보기 iframe은 저장소 변경 알림을 받아 다시 그린다.
document.querySelectorAll<HTMLSelectElement>('[data-sample-picker]').forEach((select) => {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(SAMPLE_STORE);
  } catch {
    // 저장소를 못 쓰면 기본 주제만 쓴다.
  }
  if (saved && [...select.options].some((o) => o.value === saved)) select.value = saved;
  select.addEventListener('change', () => {
    try {
      localStorage.setItem(SAMPLE_STORE, select.value);
    } catch {
      // 저장하지 못해도 화면은 그대로 둔다.
    }
  });
});
