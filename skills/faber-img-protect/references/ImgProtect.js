// Deters casual saving of images. It does NOT stop screenshots or DevTools.
const STYLE_ID = 'faber-img-protect-style';
const CSS = `
  img:not([data-img-allow]) {
    -webkit-user-drag: none; -webkit-touch-callout: none;
    -webkit-user-select: none; user-select: none;
    pointer-events: none;   /* clicks pass through to the parent link or button */
  }
  [data-img-protect] { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
`;
const BLOCKED = 'img:not([data-img-allow]), [data-img-protect]';
let cleanup = null;

export function initImageProtection() {
  if (typeof document === 'undefined') return () => {};
  if (cleanup) return cleanup; // safe to call twice

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.appendChild(style);

  const block = (event) => {
    const target = event.target;
    const element = target instanceof Element ? target : target?.parentElement;
    if (element?.closest(BLOCKED)) event.preventDefault();
  };
  document.addEventListener('contextmenu', block, true);
  document.addEventListener('dragstart', block, true);

  const mark = (node) => {
    if (node.matches?.('img:not([data-img-allow])')) node.setAttribute('draggable', 'false');
    node.querySelectorAll?.('img:not([data-img-allow])').forEach((img) => img.setAttribute('draggable', 'false'));
  };
  mark(document.documentElement);
  const observer = new MutationObserver((records) => {
    records.forEach((record) => record.addedNodes.forEach(mark));
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  cleanup = () => {
    document.removeEventListener('contextmenu', block, true);
    document.removeEventListener('dragstart', block, true);
    observer.disconnect();
    style.remove();
    cleanup = null;
  };
  return cleanup;
}
