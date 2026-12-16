/*
  Shared behaviour of every figure page:
  1. injects the icon sprite, so a page only writes <svg class="ic"><use href="#i-name"/></svg>;
  2. numbers the figure from its position in FIGURES or CASE_FIGURES ("FIG. 03 / 09", "CASE 03 / 08"),
     so adding or reordering a figure is one edit here;
  3. reports the page height to the renderer (data-h on <html>).
  Icons are original line drawings; no third-party logo is used or stored.
*/
// Handbook figures (README and skills). The cover carries no number.
const FIGURES = [
  'foundations',
  'contracts',
  'routing',
  'protocol',
  'governance',
  'lifecycle',
  'case-study-overview',
  'copilot-harness-map',
  'local-to-copilot-migration'
];

// The case study has its own series (pages in ./case-study).
const CASE_FIGURES = [
  'studio-roster',
  'request-map',
  'small-requests',
  'team-and-parallel',
  'full-feature',
  'models-at-work',
  'approval-and-release',
  'when-things-go-wrong'
];

const ICONS = {
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
  layers: '<path d="M12 3.5l9 4.5-9 4.5L3 8z"/><path d="M3 12l9 4.5 9-4.5"/><path d="M3 16l9 4.5 9-4.5"/>',
  people: '<circle cx="9" cy="8.5" r="3"/><path d="M3 19.5c0-3.3 2.7-5.8 6-5.8s6 2.5 6 5.8"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16.6 14.2c2.6.3 4.4 2.3 4.4 5"/>',
  person: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c0-4.1 3.4-7.3 7.5-7.3s7.5 3.2 7.5 7.3"/>',
  box: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5"/><path d="M12 12v9"/>',
  shield: '<path d="M12 3l7.5 2.9v5.8c0 4.4-3 7.6-7.5 9.3-4.5-1.7-7.5-4.9-7.5-9.3V5.9z"/><path d="M8.6 12l2.4 2.4 4.4-4.8"/>',
  book: '<path d="M3 5.5c3-1 6-1 9 .8 3-1.8 6-1.8 9-.8V19c-3-1-6-1-9 .8-3-1.8-6-1.8-9-.8z"/><path d="M12 6.3v13.5"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  wrench: '<path d="M20 7.6a4.5 4.5 0 0 1-6.1 4.2L6.6 19.1a1.8 1.8 0 0 1-2.6-2.6l7.3-7.3A4.5 4.5 0 0 1 16.5 3.1l-2.7 2.7.6 2.9 2.9.6z"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2.5"/><rect x="9.75" y="9.75" width="4.5" height="4.5" rx=".8"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
  tree: '<rect x="9" y="3" width="6" height="5" rx="1.2"/><rect x="3" y="16" width="6" height="5" rx="1.2"/><rect x="15" y="16" width="6" height="5" rx="1.2"/><path d="M12 8v4M6 16v-4h12v4"/>',
  chat: '<path d="M4 5h16v11H10.5L6 20v-4H4z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>',
  bars: '<path d="M5 20v-5M10 20V10M15 20v-8M20 20V5"/>',
  gauge: '<path d="M4 17.5a8 8 0 1 1 16 0"/><path d="M12 17.5l4-6.5"/><circle cx="12" cy="17.5" r=".8"/>',
  cycle: '<path d="M20 11a8 8 0 0 0-14.5-4"/><path d="M4.5 3.5v4h4"/><path d="M4 13a8 8 0 0 0 14.5 4"/><path d="M19.5 20.5v-4h-4"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/>',
  lock: '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  flask: '<path d="M9 3h6"/><path d="M10 3v6l-5.2 9a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7.5 15h9"/>',
  gear: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.01"/>',
  folder: '<path d="M3 6h6l2 2.5h10V19H3z"/>',
  plug: '<path d="M9 3v5M15 3v5"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v4"/>',
  hook: '<path d="M12 3v11a4 4 0 1 1-4-4"/><circle cx="12" cy="3.5" r=".8"/>',
  window: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18"/><path d="M6 7h.01M8.5 7h.01"/>',
  pen: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
  swap: '<path d="M4 8h14l-3-3"/><path d="M20 16H6l3 3"/>',
  link: '<path d="M9 15l6-6"/><path d="M10.5 6.5L12 5a4 4 0 0 1 5.7 5.7l-1.5 1.5"/><path d="M13.5 17.5L12 19a4 4 0 0 1-5.7-5.7l1.5-1.5"/>',
  bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  rocket: '<path d="M12 15l-3-3c1-5 4-8 9-9-1 5-4 8-9 9z"/><path d="M9 12l-4 1 3-4M12 15l-1 4 4-3"/><circle cx="14.5" cy="9.5" r="1.2"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>'
};

(function () {
  const sprite = Object.entries(ICONS)
    .map(([name, body]) => `<symbol id="i-${name}" viewBox="0 0 24 24">${body}</symbol>`)
    .join('');
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute"><defs>${sprite}</defs></svg>`);

  const name = decodeURIComponent(location.pathname.split('/').pop()).replace(/\.html$/, '');
  const fig = document.querySelector('.fig');
  const two = (n) => String(n).padStart(2, '0');
  if (fig && FIGURES.includes(name)) fig.textContent = `FIG. ${two(FIGURES.indexOf(name) + 1)} / ${two(FIGURES.length)}`;
  if (fig && CASE_FIGURES.includes(name)) fig.textContent = `CASE ${two(CASE_FIGURES.indexOf(name) + 1)} / ${two(CASE_FIGURES.length)}`;

  const report = () => document.documentElement.setAttribute('data-h', Math.ceil(document.documentElement.getBoundingClientRect().height));
  report();
  window.addEventListener('load', report);
})();
