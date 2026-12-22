/* The hero film as a sequence of WebP frames, drawn to a canvas so scroll can play it both ways.
   Frames load in passes (the opening first, then every 8th, 4th, 2nd, then the rest), so whatever
   frame the scroll asks for, a near one is already there. */
export type FilmSet = { dir: string; count: number; w: number; h: number };

export const FILM = {
  wide: { dir: "/media/film/wide", count: 264, w: 1280, h: 720 } as FilmSet,
  tall: { dir: "/media/film/tall", count: 264, w: 540, h: 960 } as FilmSet,
  fps: 12,
  introEnd: 38, // the opening plays by itself up to here: the ember, the bang, into the plasma
  jFrame: 252, // the J has formed
};

export const frameUrl = (set: FilmSet, i: number) => `${set.dir}/f${String(i).padStart(3, "0")}.webp`;

export function loadFilm(set: FilmSet, onFrame?: (i: number) => void) {
  const imgs: (HTMLImageElement | null)[] = new Array(set.count).fill(null);
  const order: number[] = [];
  const seen = new Set<number>();
  const add = (i: number) => { if (i >= 0 && i < set.count && !seen.has(i)) { seen.add(i); order.push(i); } };
  for (let i = 0; i <= FILM.introEnd + 2; i++) add(i);
  for (const step of [8, 4, 2, 1]) for (let i = 0; i < set.count; i += step) add(i);
  let cancelled = false, next = 0;
  const pump = () => {
    if (cancelled || next >= order.length) return;
    const i = order[next++], im = new Image();
    im.decoding = "async";
    im.onload = () => { if (cancelled) return; imgs[i] = im; onFrame?.(i); pump(); };
    im.onerror = () => pump();
    im.src = frameUrl(set, i);
  };
  for (let k = 0; k < 6; k++) pump(); // six requests in flight
  const nearest = (i: number) => {
    const c = Math.max(0, Math.min(set.count - 1, Math.round(i)));
    for (let d = 0; d < set.count; d++) {
      if (imgs[c - d]) return imgs[c - d]!;
      if (imgs[c + d]) return imgs[c + d]!;
    }
    return null;
  };
  return { imgs, nearest, cancel: () => { cancelled = true; } };
}

/* draw an image to fill the canvas, like object-fit: cover */
export function drawCover(ctx: CanvasRenderingContext2D, im: HTMLImageElement, cw: number, ch: number) {
  const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
  ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h);
}
