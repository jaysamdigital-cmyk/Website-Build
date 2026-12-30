/* Shared by all five routes: logo geometry, copy, media list, smooth scroll and small maths helpers. */
window.J = (() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const map = (v, a, b, c = 0, d = 1) => lerp(c, d, clamp((v - a) / (b - a)));
  const smooth = t => t * t * (3 - 2 * t);
  const out = t => 1 - Math.pow(1 - t, 4);
  const inOut = t => t < .5 ? 8 * t ** 4 : 1 - Math.pow(-2 * t + 2, 4) / 2;

  /* The locked JASPA wordmark (D15 with F1) as clean outlines. Cap height 100, width 454. */
  const LETTERS = [
    'M27.8 0H66V67A33 33 0 0 1 0 67H26A7 7 0 0 0 40 67V26H27.8Z',
    'M75 0H166V100H142V24H110V100H86V24H75Z',
    'M186 0H258V24H210V38H258V100H186V76H234V62H186Z',
    'M267 0H354V70H302V100H278V24H267ZM302 24V46H330V24Z',
    'M363 0H454V100H430V24H398V100H374V24H363Z'
  ];
  const GEMS = [[6.5, 13, 15.6, 7], [126, 62, 16, 6.4], [414, 62, 16, 6.4]];
  const MARK = 'M90 36H140V124A43 43 0 0 1 54 124H88A9 9 0 0 0 106 124V70H90Z';
  const MARKGEM = [62.5, 53, 20.4, 9.2];
  const gem = (x, y, r) => `M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`;
  /* frame = diamond colour: volt on dark grounds, ink on light grounds (volt core either way) */
  const word = (frame = '#d4ff3a', cls = '') => `<svg class="${cls}" viewBox="-10 -4 466 108" role="img" aria-label="JASPA">` +
    LETTERS.map(d => `<path d="${d}" fill="currentColor"/>`).join('') +
    GEMS.map(([x, y, r, c]) => `<path d="${gem(x, y, r)}" fill="${frame}"/><path d="${gem(x, y, c)}" fill="#d4ff3a"/>`).join('') + '</svg>';

  const pillars = [
    { id: 'brand', name: 'Brand and identity', title: 'A brand is a promise you can see.',
      body: 'We find what makes yours different, then turn it into a mark, colours, type and rules your team can use every day.',
      get: ['Strategy and naming', 'Logo, colour and type', 'Brand guidelines', 'Packaging and print'],
      work: [['sneaker', 'Pixel sneaker', 'Pixel-art high-top sneaker poster in lime and charcoal'], ['gold-case', 'Engraved phone case', 'Gold phone case render engraved Phillips Digital'], ['geometry', 'Geometry set', 'Flat red scene of a cube, ring and octahedron on a grid']] },
    { id: 'ads', name: 'Paid social and ads', title: 'Ads that earn their keep.',
      body: 'We plan, make and run your campaigns. Every week we test new creative, back what works and cut what does not.',
      get: ['Meta, TikTok and Google', 'New creative every week', 'Tracking and testing', 'Plain-English reports'],
      work: [['kingz', 'Kingz', 'Statue with crossed-out eyes behind yellow KINGZ lettering'], ['profile', 'Blue profile', 'Glossy blue character in profile on magenta'], ['grillz', 'Gold grillz', 'Glossy blue character smiling with gold grillz']] },
    { id: 'content', name: 'Content and video', title: 'Content people actually watch.',
      body: 'Short videos, product shoots, motion graphics and 3D, planned around what you sell and cut for every platform.',
      get: ['Short-form video', 'Motion graphics and 3D', 'Product shoots', 'Monthly content plans'],
      work: [['laser-grid', 'Laser grid reveal', 'Close view of a car light bar glowing pink', 'laser-grid.mp4'], ['samurai', 'Neon samurai', 'Armoured samurai robot lit by green neon'], ['marble', 'Marble and paint', 'Marble bust covered in glossy red paint'], ['train', 'Night train', 'Train streaking past a graffiti wall']] },
    { id: 'web', name: 'Web and SEO', title: 'Websites that feel good and get found.',
      body: 'Fast websites and Shopify stores that are easy to use and easy to update, then the search work that brings people to them.',
      get: ['Shopify and custom sites', 'Landing pages', 'Technical and local SEO', 'Speed and upkeep'],
      work: [['ascii', 'File 07', 'Car rendered as green ASCII and dither blocks'], ['topo', 'Vector terrain', 'White contour lines over a dark landscape'], ['studio', 'At the desk', 'Flat illustration of a designer at a monitor on red']] }
  ];
  const mail = 'hello@jaspacreative.com';

  /* Files are fetched to blobs so WebGL may read them inside the preview frame. */
  const cache = {};
  const blob = f => cache[f] ||= fetch('img/' + f).then(r => { if (!r.ok) throw Error(f); return r.blob(); }).then(b => URL.createObjectURL(b));
  const image = n => blob(n + '.webp').then(u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; }));
  const video = f => blob(f).then(u => new Promise(ok => { const v = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, src: u }); v.setAttribute('playsinline', ''); v.onloadeddata = () => ok(v); v.play?.().catch(() => {}); }));

  const pointer = { x: 0, y: 0, sx: 0, sy: 0, px: -1e4, py: -1e4 };
  addEventListener('pointermove', e => { pointer.px = e.clientX; pointer.py = e.clientY; pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = e.clientY / innerHeight * 2 - 1; });

  let lenis = null;
  const state = { y: scrollY, v: 0, t: 0 };
  const run = fn => {
    if (!still && window.Lenis) lenis = new Lenis({ lerp: .085, wheelMultiplier: .9 });
    let last = 0, py = scrollY;
    const bar = document.querySelector('.top'); let mark = scrollY;
    const loop = ms => {
      lenis?.raf(ms);
      const dt = Math.min(.05, (ms - last) / 1000 || .016); last = ms;
      state.y = scrollY; state.v = lerp(state.v, (state.y - py) / Math.max(dt, .008), .12); py = state.y;
      if (!still) state.t += dt;
      pointer.sx = lerp(pointer.sx, still ? 0 : pointer.x, .05); pointer.sy = lerp(pointer.sy, still ? 0 : pointer.y, .05);
      if (Math.abs(state.y - mark) > 60) { bar?.classList.toggle('away', state.y > mark && state.y > innerHeight * .6); mark = state.y; }
      if (!document.hidden) fn(state, dt);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const to = a.dataset.y ? +a.dataset.y * innerHeight : document.querySelector(a.getAttribute('href')); if (to == null) return;
      e.preventDefault(); lenis ? lenis.scrollTo(to, { duration: 1.6 }) : (typeof to === 'number' ? scrollTo(0, to) : to.scrollIntoView());
    });
  };
  /* text lines rise gently as they arrive; without JS or with reduced motion they are simply there */
  const reveal = (sel = '[data-in]') => {
    if (still || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll(sel).forEach(el => { el.classList.add('will-in'); io.observe(el); });
  };
  return { still, clamp, lerp, map, smooth, out, inOut, LETTERS, GEMS, MARK, MARKGEM, gem, word, pillars, mail, image, video, blob, pointer, state, run, reveal };
})();
