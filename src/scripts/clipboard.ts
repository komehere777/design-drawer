// 복사와 버튼 문구 바꾸기. 여러 스크립트가 함께 쓴다.
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // 권한이 없거나 http 환경일 때의 대안
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

/** 버튼 글자를 잠깐 "복사했어요"로 바꿨다가 되돌린다. */
export function flash(btn: HTMLElement, message: string) {
  const original = btn.dataset.label ?? btn.textContent ?? '';
  btn.dataset.label = original;
  btn.textContent = message;
  btn.dataset.done = '';
  window.setTimeout(() => {
    btn.textContent = original;
    delete btn.dataset.done;
  }, 1600);
}
