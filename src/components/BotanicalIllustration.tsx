// Each leaf starts at its own stem joint. Vary the tilt, length and handedness.
const leaves = [
  [153, 315, -81, 1.12, 1], [174, 291, 58, 1.22, -1],
  [199, 256, -46, 1.13, -1], [211, 233, 76, 1.16, 1],
  [243, 191, -18, 1.03, 1], [257, 178, 54, 1.08, -1],
  [300, 147, 4, .94, -1], [318, 134, 75, .86, 1],
  [347, 111, 39, .91, -1], [139, 244, -75, .92, 1],
  [131, 215, 17, .84, -1], [122, 185, -22, .94, 1],
  [285, 264, 31, .8, -1], [310, 251, 93, .9, 1],
  [354, 228, 62, 1, -1],
];

export function BotanicalIllustration() {
  return (
    <svg viewBox="0 0 460 400" fill="none" aria-hidden="true">
      <g>
        <rect x="82" y="30" width="298" height="341" rx="5" fill="var(--surface)" />
        <circle cx="212" cy="152" r="85" fill="var(--accent)" opacity=".83" />
        <path d="M65 97V14h71M398 308v79h-71" stroke="var(--olive)" />
      </g>
      <g stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
        <path strokeWidth="2.1" d="M96 388C208 260 196 213 300 147Q328 128 347 111" />
        <path strokeWidth="1.5" d="M153 315Q156 274 139 244Q126 207 122 185M174 291Q251 282 285 264Q326 245 354 228" />
        {leaves.map(([x, y, angle, length, side], i) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${angle}) scale(${side * length} ${length})`}>
            <path d="M0 0C-2-22 8-56 18-87" />
            <path d="M0-9C-18-38 11-59 19-94C36-51 11-24 0-9Z"
              fill={i % 3 === 1 ? 'var(--leaf)' : 'var(--olive)'} />
            <g stroke="var(--background)" strokeWidth=".8" opacity=".85">
              <path d="M0-10Q9-51 18-87" />
              {[0, 1, 2, 3, 4].map(n => (
                <path key={n} transform={`translate(${n * 2.35} ${-21 - 10 * n})`}
                  d="M2 0l10-13M2-2l-5-14" strokeWidth=".55" />
              ))}
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
