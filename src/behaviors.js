/*! lunetta v0.1.1 | MIT License | https://akshittiwari.cv */
// Optional motion for frames in the browser. Both respect the reduced motion setting.
const calm = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Leans the frame toward the pointer. Returns a function that removes it again.
export function tilt(el, { max = 9, perspective = 1400, reset = true } = {}) {
  if (!el || calm()) return () => {};
  const base = el.style.transform;
  let raf = 0;
  const move = (e) => {
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      el.style.transition = 'transform 80ms linear';
      el.style.transform = `perspective(${perspective}px) rotateY(${(x * max * 2).toFixed(2)}deg) rotateX(${(-y * max * 2).toFixed(2)}deg)`;
    });
  };
  const leave = () => {
    if (!reset) return;
    cancelAnimationFrame(raf);
    el.style.transition = 'transform 500ms cubic-bezier(.2,.8,.2,1)';
    el.style.transform = base;
  };
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', leave);
  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerleave', leave);
    el.style.transform = base;
  };
}

// Slowly scrolls a tall picture inside the screen, down and back up. Returns a stop function.
export function autoScroll(screen, { speed = 60, pause = 1200 } = {}) {
  const img = screen && screen.querySelector('img, video, picture');
  if (!img || calm() || typeof img.animate !== 'function') return () => {};
  let anim;
  const prev = { height: img.style.height, fit: img.style.objectFit };
  const start = () => {
    if (anim) anim.cancel();
    img.style.height = 'auto';
    img.style.objectFit = 'fill';
    const travel = img.offsetHeight - screen.clientHeight;
    if (travel < 4) return;
    const run = (travel / speed) * 1000, total = run * 2 + pause * 2;
    anim = img.animate(
      [
        { transform: 'translateY(0)', offset: 0 },
        { transform: 'translateY(0)', offset: pause / total },
        { transform: `translateY(${-travel}px)`, offset: (pause + run) / total },
        { transform: `translateY(${-travel}px)`, offset: (pause * 2 + run) / total },
        { transform: 'translateY(0)', offset: 1 },
      ],
      { duration: total, iterations: Infinity, easing: 'ease-in-out' },
    );
  };
  if (img.complete === false) img.addEventListener('load', start, { once: true });
  else start();
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(start) : null;
  if (ro) ro.observe(screen);
  return () => {
    if (anim) anim.cancel();
    if (ro) ro.disconnect();
    img.style.height = prev.height;
    img.style.objectFit = prev.fit;
  };
}
