// Grown-up cartoon backdrop: halftone dot fades in two corners and a few thin ink doodles at low opacity,
// like the margins of a designer's sketchbook. Same in both themes (the ink follows the theme).
// Only a couple of pieces drift, slowly, with transform; everything sits in the fixed backdrop.
export default function ToonSky() {
  return (
    <span className="toon-sky" aria-hidden="true">
      <svg className="sk-rings" viewBox="0 0 400 400"><circle cx="200" cy="200" r="190" /><circle cx="200" cy="200" r="150" /><circle cx="200" cy="200" r="110" strokeDasharray="2 10" /></svg>
      <svg className="sk-arc" viewBox="0 0 300 160"><path d="M10 150 A140 140 0 0 1 290 150" strokeDasharray="1 12" /></svg>
      <svg className="sk-plus p1" viewBox="0 0 24 24"><path d="M12 3v18M3 12h18" /></svg>
      <svg className="sk-plus p2" viewBox="0 0 24 24"><path d="M12 3v18M3 12h18" /></svg>
      <svg className="sk-plus p3" viewBox="0 0 24 24"><path d="M12 3v18M3 12h18" /></svg>
      <svg className="sk-squiggle" viewBox="0 0 120 24"><path d="M3 12 q10 -12 20 0 t20 0 t20 0 t20 0 t20 0 t14 0" /></svg>
      <svg className="sk-tri" viewBox="0 0 40 40"><path d="M20 5 L36 33 H4 Z" /></svg>
      <svg className="sk-spark" viewBox="0 0 40 40"><path d="M20 3 C21.6 14 26 18.4 37 20 C26 21.6 21.6 26 20 37 C18.4 26 14 21.6 3 20 C14 18.4 18.4 14 20 3 Z" /></svg>
      <svg className="sk-zig" viewBox="0 0 90 20"><path d="M3 16 L15 4 L27 16 L39 4 L51 16 L63 4 L75 16 L87 4" /></svg>
    </span>
  )
}
