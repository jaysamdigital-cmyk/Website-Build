/* Film reel frames for Act 3. Stills and the Laser Grid clip are motion and 3D work by
   Jason at Phillips Digital, used with permission (see ASSETS.md). Loops marked PLACEHOLDER
   will be replaced with real shoots. */
export type ReelFrame = {
  id: string;
  title: string;
  kind: string;
  ratio: "16:9" | "9:16" | "4:5";
  poster: string;
  width: number;
  height: number;
  video?: { mp4: string; webm: string };
  alt: string;
};

export const reel: ReelFrame[] = [
  { id: "laser", title: "Laser grid reveal", kind: "Motion", ratio: "4:5", poster: "/media/phillips/laser-grid.jpg", width: 576, height: 720,
    video: { mp4: "/media/loops/laser-grid.mp4", webm: "/media/loops/laser-grid.webm" }, alt: "A logo revealed by sweeping green laser lines on a dark grid" },
  { id: "graffiti", title: "Wall piece", kind: "3D", ratio: "16:9", poster: "/media/phillips/graffiti.jpg", width: 1600, height: 911, alt: "Yellow graffiti lettering on a blue painted brick wall" },
  { id: "grillz", title: "Gold grillz", kind: "3D", ratio: "16:9", poster: "/media/phillips/grillz.jpg", width: 1600, height: 911, alt: "A glossy blue character smiling with gold grillz" },
  { id: "samurai", title: "Neon samurai", kind: "3D", ratio: "16:9", poster: "/media/phillips/samurai.jpg", width: 1600, height: 911, alt: "An armoured samurai robot lit by green neon" },
  { id: "gold-case", title: "Phone case", kind: "Product", ratio: "9:16", poster: "/media/phillips/gold-case.jpg", width: 957, height: 1579, alt: "A gold phone case with a ring holder" },
  { id: "train", title: "Night train", kind: "Motion", ratio: "16:9", poster: "/media/phillips/train.jpg", width: 1600, height: 911, alt: "A train streaking past a graffiti-covered tunnel wall" },
  { id: "marble", title: "Marble bust", kind: "3D", ratio: "16:9", poster: "/media/phillips/marble.jpg", width: 1600, height: 900, alt: "A marble bust covered in glossy red paint" },
  { id: "tv", title: "Static", kind: "Motion", ratio: "16:9", poster: "/media/phillips/tv.jpg", width: 1600, height: 900, alt: "An old television showing static in a green haze" },
];
