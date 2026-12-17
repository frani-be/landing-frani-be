const { cos, sin, hypot, PI } = Math;
const ringCount = 144;

export const studies = [
  { es: 'Órbita', en: 'Orbit', twist: 1.5, tilt: 1.04, phase: .15, radius: 148, wave: 90, width: 77, rotation: .52 },
  { es: 'Flor', en: 'Bloom', twist: 2.5, tilt: .8, phase: 0, radius: 110, wave: 65, width: 35, rotation: .28 },
  { es: 'Pliegue', en: 'Fold', twist: 1, tilt: 1.05, phase: .7, radius: 130, wave: 82, width: 80, rotation: 2.08 },
  { es: 'Trébol', en: 'Clover', twist: 1.5, tilt: .32, phase: .8, radius: 128, wave: 33, width: 44, rotation: .28 },
];

// Each ring is a unit circle projected onto the page. The two columns
// of its matrix are the projected axes of a twisting elliptical section.
export function orbit(index = 0, x = 0, y = 0) {
  const study = studies[index];
  const tilt = study.tilt + y * .36;
  const turn = study.rotation + x * .5;
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  const rings = Array.from({ length: ringCount }, (_, i) => {
    const angle = i * 2 * PI / ringCount;
    const twist = study.twist * angle + study.phase + x * .35;
    function project(r: number, z: number) {
      const u = r * cos(angle);
      const v = r * sin(angle) * cos(tilt) - z * sin(tilt);
      return [u * cos(turn) + v * sin(turn), v * cos(turn) - u * sin(turn)];
    }
    const [a, b] = project(129 * cos(twist), 129 * sin(twist));
    const [c, d] = project(-study.width * sin(twist), study.width * cos(twist));
    const [cx, cy] = project(study.radius, study.wave * sin(2 * angle + .55));
    const dx = hypot(a, c), dy = hypot(b, d);
    left = Math.min(left, cx - dx);
    top = Math.min(top, cy - dy);
    right = Math.max(right, cx + dx);
    bottom = Math.max(bottom, cy + dy);
    return `matrix(${[a, b, c, d, cx, cy].map(n => n.toFixed(2)).join(' ')})`;
  });
  return { rings, viewBox: `${left - 2} ${top - 2} ${right - left + 4} ${bottom - top + 4}` };
}
