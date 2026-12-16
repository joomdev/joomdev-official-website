export function setupPlanner(goals: string[][]) {
  const get = (id: string) => document.getElementById(id)!;
  const root = document.querySelector<HTMLElement>('.project[data-service]')!;

  const service = root.dataset.service!;
  const contact = root.querySelector<HTMLAnchorElement>('#discuss')!.hash;
  const choices = document.querySelectorAll<HTMLButtonElement>('.project button');
  let goal = 0;
  function draw(i: number) {
    goal = i;
    choices.forEach((btn, j) => btn.setAttribute('aria-pressed', String(i === j)));
    const [, copy, ...features] = goals[i];
    const p = document.createElement('p');
    p.textContent = copy;
    get('needs').replaceChildren(
      p,
      ...features.map((text) => {
        const label = document.createElement('label'),
          input = document.createElement('input');
        input.type = 'checkbox';
        input.value = text;
        label.append(input, text);
        return label;
      }),
    );
  }
  choices.forEach((btn, i) => (btn.onclick = () => draw(i)));
  draw(0);
  get('ongoing')?.addEventListener('click', () => draw(goals.findIndex(([name]) => name === 'Get Ongoing Help')));
  const frame = document.querySelector<HTMLIFrameElement>(contact + ' iframe')!;
  let editing = false;
  // Wait for the current embed to initialize before replacing a pending brief.
  let ready = false;
  let queued = '';
  function loadBrief(url: string) {
    ready = false;
    frame.src = url;
  }
  frame.addEventListener('load', () => {
    ready = true;
    if (queued) {
      loadBrief(queued);
      queued = '';
    } else {
      frame.inert = false;
    }
  });
  window.addEventListener('blur', () => {
    if (document.activeElement === frame) editing = true;
  });
  function prefill(message: string) {
    if (message === get('selection').textContent) return true;
    if (editing && !confirm('Changing the brief will clear existing form entries. Continue?')) return false;
    const src = new URL(frame.src);
    src.searchParams.set('project_requirements', message + ' · ' + location.origin + location.pathname);
    if (ready || frame.loading === 'lazy') loadBrief(src.href);
    else {
      queued = src.href;
      frame.inert = true;
    }
    get('selection').textContent = message;
    editing = false;
    return true;
  }
  prefill(service);
  for (const a of document.querySelectorAll<HTMLAnchorElement>(`.commerce a[href="${contact}"]`)) {
    a.onclick = (event) => {
      let brief = service;
      if (a.id === 'discuss')
        brief = [
          brief,
          goals[goal][0],
          ...Array.from(document.querySelectorAll<HTMLInputElement>('#needs input:checked'), (x) => x.value),
        ].join(' · ');
      else if (a.id === 'growth') brief += ' · Store growth';
      else if (a.dataset.interest) brief += ' · ' + a.dataset.interest;
      else return;
      if (!prefill(brief)) event.preventDefault();
    };
  }
}
