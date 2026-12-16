import gsap from 'gsap';
export function setupSwitches(selector: string) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  document.querySelectorAll<HTMLElement>(selector).forEach((root) => {
    const keys = root.querySelectorAll<HTMLButtonElement>('[data-switch-key]');
    const panels = root.querySelectorAll<HTMLElement>('[data-switch-panel]');
    const paths = root.querySelectorAll<SVGPathElement>('.wires path');
    function activate(index: number, animate = true) {
      keys.forEach((btn, i) => btn.setAttribute('aria-pressed', String(index === i)));
      panels.forEach((panel, i) => (panel.hidden = index !== i));
      paths.forEach((path, i) => path.classList.toggle('lit', i === index));
      if (animate && motion.matches) {
        const panel = panels[index];
        const items = panel.querySelectorAll('li');
        gsap.fromTo(
          items.length ? items : panel,
          { opacity: 0.4, y: 6 },
          { opacity: 1, y: 0, stagger: 0.09, duration: 0.28, overwrite: true },
        );
        const wire = paths[index];
        if (wire)
          gsap.fromTo(
            wire,
            { strokeDasharray: wire.getTotalLength(), strokeDashoffset: wire.getTotalLength() },
            { strokeDashoffset: 0, duration: 0.45, overwrite: true },
          );
      }
    }
    keys.forEach((btn, i) => {
      btn.onclick = () => activate(i);
      if (paths.length)
        btn.onpointerenter = (e) => {
          if (e.pointerType === 'mouse') activate(i);
        };
    });
    activate(0, paths.length > 0);
    root.querySelector<HTMLElement>('[data-controls]')?.removeAttribute('hidden');
  });
}
