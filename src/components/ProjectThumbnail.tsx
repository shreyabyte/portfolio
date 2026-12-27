import { useState } from 'react';
import type { Thumbnail } from '../data/projects';

function Print({ tone }: Pick<Thumbnail, 'tone'>) {
  return (
    <svg viewBox="0 0 480 300" fill="none" stroke="currentColor" aria-hidden="true">
      {tone === 'sage' && (
        <g transform="translate(240 150) rotate(-17)">
          {Array.from({ length: 24 }, (_, i) => (
            <ellipse key={i} rx="134" ry="54" transform={`rotate(${i * 4 - 46})`} strokeWidth="1.15" />
          ))}
          <circle r="18" fill="currentColor" />
        </g>
      )}
      {tone === 'sand' && (
        <>
          <circle cx="293" cy="112" r="56" fill="currentColor" opacity=".72" />
          {Array.from({ length: 18 }, (_, i) => (
            <path key={i} strokeWidth="1.25" fill="var(--paper)"
              d={`M-5 ${157 + i * 5} Q85 ${195 - i} 154 ${134 + i * 6} T305 ${163 + i * 5} Q375 ${215 + i * 6} 485 ${116 + i * 8} V310 H-5`} />
          ))}
        </>
      )}
      {tone === 'rose' && (
        <>
          <g opacity=".5" strokeWidth="1.2" transform="rotate(-26 240 150)">
            {Array.from({ length: 15 }, (_, i) => (
              <rect key={i} x={138 - i * 22} y={87 - i * 22} width={204 + i * 44}
                height={126 + i * 44} rx={34 + i * 22} />
            ))}
          </g>
          <path d="M130 197H209Q240 197 240 166V134Q240 103 271 103H350"
            stroke="var(--paper)" strokeWidth="14" />
          <path d="M130 197H209Q240 197 240 166V134Q240 103 271 103H350" strokeWidth="4" />
          <circle cx="130" cy="197" r="11" fill="var(--paper)" strokeWidth="4" />
          <circle cx="350" cy="103" r="12" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export function ProjectThumbnail({ tone, screenshot, compact }: Thumbnail & { compact?: boolean }) {
  const [failed, setFailed] = useState(false);
  const sizes = compact
    ? '(max-width: 56rem) 80px, min(10vw, 150px)'
    : '(max-width: 40rem) 90vw, (max-width: 56rem) 32vw, min(27vw, 400px)';
  return (
    <div className="project-print" data-tone={tone}>
      {screenshot && !failed ? (
        <img
          src={screenshot.src}
          srcSet={screenshot.smallSrc + ' 400w, ' + screenshot.src + ' 1200w'}
          sizes={sizes}
          width={1200}
          height={screenshot.height}
          alt={screenshot.alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : <Print tone={tone} />}
    </div>
  );
}
