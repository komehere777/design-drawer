// 미리보기 iframe을 틀 크기에 맞춰 축소하고, fit 모드에서는 내용 높이에 맞춰 늘린다.
export interface FrameHandle {
  el: HTMLElement;
  frame: HTMLIFrameElement;
  layout(): void;
  setWidth(px: number): void;
}

const handles = new WeakMap<HTMLElement, FrameHandle>();

export function setupFrame(el: HTMLElement): FrameHandle {
  const existing = handles.get(el);
  if (existing) return existing;

  const frame = el.querySelector('iframe')!;
  let contentHeight = 0;

  const layout = () => {
    if (!el.clientWidth) return; // 숨겨진 탭 안에 있을 때
    // 틀이 기준 폭보다 좁으면 축소해서 보여 주고, 더 넓으면(와이드 모니터) 틀 폭만큼 넓혀서 꽉 채운다.
    const width = Math.max(Number(el.dataset.width) || 1280, el.clientWidth);
    const scale = el.clientWidth / width;
    frame.style.width = `${width}px`;
    frame.style.transform = `scale(${scale})`;
    if (el.dataset.mode === 'fit') {
      const h = contentHeight || 600;
      frame.style.height = `${h}px`;
      el.style.height = `${Math.ceil(h * scale)}px`;
    } else {
      frame.style.height = `${Math.ceil(el.clientHeight / scale)}px`;
    }
  };

  window.addEventListener('message', (e) => {
    if (e.source !== frame.contentWindow || e.data?.type !== 'dd:height') return;
    if (e.data.height === contentHeight) return;
    contentHeight = e.data.height;
    if (el.dataset.mode === 'fit') layout();
  });

  new ResizeObserver(layout).observe(el);
  layout();

  const handle: FrameHandle = {
    el,
    frame,
    layout,
    setWidth(px) {
      el.dataset.width = String(px);
      el.style.maxWidth = px < 1280 ? `${px}px` : '';
      layout();
    },
  };
  handles.set(el, handle);
  return handle;
}

export function setupAllFrames(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-pf]').forEach(setupFrame);
}
