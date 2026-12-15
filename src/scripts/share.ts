// 내비게이션의 주소 버튼과 "휴대폰으로 열기" 창. QR 코드는 창을 처음 열 때 만든다.
import { copyText, flash } from './clipboard';

const btn = document.querySelector<HTMLButtonElement>('[data-share]');
const dialog = document.querySelector<HTMLDialogElement>('[data-share-dialog]');

/** 사람이 읽고 따라 치기 쉬운 주소: https://와 끝의 /를 뺀다. */
function readable(href: string): string {
  return href.replace(/^https:\/\//, '').replace(/\/$/, '');
}

function qrSvg(modules: boolean[][]): string {
  const n = modules.length;
  let d = '';
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (!modules[y][x]) continue;
      let run = 1;
      while (x + run < n && modules[y][x + run]) run++;
      d += `M${x} ${y}h${run}v1h-${run}z`;
      x += run;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="주소 QR 코드"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}

if (btn && dialog) {
  const home = new URL(document.body.dataset.base ?? '/', location.origin).href;
  const label = btn.querySelector<HTMLElement>('[data-share-addr]');
  if (label) label.textContent = readable(home);

  const qr = dialog.querySelector<HTMLElement>('[data-share-qr]')!;
  const addr = dialog.querySelector<HTMLElement>('[data-share-url]')!;
  const targets = dialog.querySelector<HTMLElement>('[data-share-target]')!;
  const copy = dialog.querySelector<HTMLButtonElement>('[data-share-copy]')!;
  let current = home;

  const show = async (which: 'home' | 'page') => {
    current = which === 'page' ? location.href : home;
    for (const b of targets.querySelectorAll('button')) b.setAttribute('aria-selected', String(b.dataset.target === which));
    addr.textContent = readable(current);
    addr.toggleAttribute('data-long', current.length > 64);
    const { encode } = await import('uqr');
    qr.innerHTML = qrSvg(encode(current, { ecc: 'M', border: 4 }).data);
  };

  btn.addEventListener('click', () => {
    // 첫 화면에서는 두 주소가 같으므로 고르는 단추를 숨긴다.
    targets.hidden = location.href.replace(/#$/, '') === home;
    dialog.showModal();
    void show('home');
  });
  targets.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-target]');
    if (b) void show(b.dataset.target as 'home' | 'page');
  });
  copy.addEventListener('click', async () => flash(copy, (await copyText(current)) ? '복사했어요' : '복사하지 못했어요'));
  // 창 바깥(배경)을 누르면 닫는다.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}
