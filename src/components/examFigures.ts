const svg = (body: string) =>
  `<svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" role="img">${body}</svg>`;

const plate = (fill: string, text: string, textFill: string, extra = '', fontSize = 13) =>
  svg(
    `<rect x="4" y="12" width="72" height="36" rx="4" fill="${fill}" stroke="#1c1917" stroke-width="1.5"/>${extra}<text x="40" y="38" font-size="${fontSize}" font-weight="bold" text-anchor="middle" fill="${textFill}">${text}</text>`,
  );

const carRear = (arm: string) =>
  svg(
    `<rect x="22" y="14" width="40" height="18" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/><circle cx="32" cy="22" r="4.5" fill="#1c1917"/><rect x="16" y="30" width="52" height="18" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/><circle cx="24" cy="38" r="3" fill="#dc2626"/><circle cx="60" cy="38" r="3" fill="#dc2626"/><rect x="20" y="48" width="8" height="6" fill="#1c1917"/><rect x="56" y="48" width="8" height="6" fill="#1c1917"/>${arm}`,
  );

/** Simplified drawings of the exam images, keyed by question number. */
export const examFigures: Record<number, string> = {
  5: svg(
    '<rect width="80" height="60" fill="#78716c"/><rect x="14" y="10" width="52" height="40" fill="none" stroke="#facc15" stroke-width="3"/><path d="M14 10 66 50M66 10 14 50" stroke="#facc15" stroke-width="3"/>',
  ),
  12: svg(
    '<rect x="8" y="6" width="64" height="50" rx="6" fill="#292524"/><path d="M24 6v50M40 6v50M56 6v50" stroke="#a8a29e" stroke-width="3"/><rect x="21" y="34" width="6" height="4" fill="#e7e5e4"/><rect x="53" y="34" width="6" height="4" fill="#e7e5e4"/><path d="M24 14v14m-4-4 4 4 4-4M56 14v14m-4-4 4 4 4-4" stroke="#fff" stroke-width="2" fill="none"/>',
  ),
  14: svg(
    `<rect x="8" y="8" width="6" height="44" fill="#57534e"/><rect x="66" y="8" width="6" height="44" fill="#57534e"/><rect x="14" y="10" width="52" height="40" fill="#d6d3d1" stroke="#57534e"/>${Array.from(
      { length: 9 },
      (_, i) => `<path d="M14 ${14 + i * 4}h52" stroke="#78716c"/>`,
    ).join('')}`,
  ),
  15: svg(
    '<rect x="4" y="12" width="12" height="38" fill="#d6d3d1" stroke="#57534e"/><rect x="30" y="16" width="44" height="30" rx="3" fill="#e7e5e4" stroke="#57534e"/><circle cx="40" cy="31" r="5" fill="#a8a29e"/><circle cx="52" cy="31" r="5" fill="#a8a29e"/><circle cx="64" cy="31" r="5" fill="#a8a29e"/><path d="M16 18h14M16 44h14M30 22h44M30 40h44" stroke="#2563eb" stroke-width="3"/>',
  ),
  19: carRear('<path d="M27 26H12V6" stroke="#1c1917" stroke-width="4" stroke-linecap="round" fill="none"/>'),
  20: plate('#16a34a', 'R·12345', '#fff'),
  23: svg(
    '<path d="M40 2 78 30 40 58 2 30Z" fill="#f97316" stroke="#1c1917" stroke-width="2"/><rect x="30" y="26" width="20" height="10" fill="#1c1917"/><rect x="38" y="20" width="8" height="8" fill="#1c1917"/><circle cx="33" cy="39" r="4" fill="#1c1917"/><circle cx="48" cy="39" r="4" fill="#1c1917"/><path d="M30 28 20 22l-4 6h8" stroke="#1c1917" stroke-width="2.5" fill="#1c1917"/>',
  ),
  25: svg(
    '<rect x="2" y="4" width="76" height="52" rx="4" fill="#15803d" stroke="#fff" stroke-width="2"/><g font-size="9" fill="#fff"><text x="8" y="20">Los Palmitos</text><text x="72" y="20" text-anchor="end">3</text><text x="8" y="34">Corozal</text><text x="72" y="34" text-anchor="end">11</text><text x="8" y="48">Sincelejo</text><text x="72" y="48" text-anchor="end">22</text></g>',
  ),
  28: svg(
    '<rect width="80" height="60" fill="#a8a29e"/><path d="M36 60C36 40 46 30 40 0M44 60C44 40 54 30 48 0" stroke="#facc15" stroke-width="3" fill="none"/><path d="M8 60C8 40 18 20 14 0M74 60C74 40 80 20 76 0" stroke="#fff" stroke-width="2" fill="none"/>',
  ),
  34: plate(
    '#1d4ed8',
    'AAA·123',
    '#1c1917',
    '<rect x="13" y="12" width="54" height="36" fill="#fff"/><text x="40" y="22" font-size="7" text-anchor="middle" fill="#1c1917">CLÁSICO</text>',
    10,
  ),
  38: carRear('<path d="M27 26H2" stroke="#1c1917" stroke-width="4" stroke-linecap="round"/>'),
  42: svg(
    '<path d="M40 14 62 44H18Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><g font-size="9" fill="#1c1917" text-anchor="middle"><text x="40" y="10">Vía</text><text x="18" y="56">Vehículo</text><text x="62" y="56">Humano</text></g>',
  ),
  46: plate('#1d4ed8', 'AA·1234', '#fff'),
};
