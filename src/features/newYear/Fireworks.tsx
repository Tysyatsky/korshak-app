import styles from './Fireworks.module.scss';

// The site's radiating-line motif (CtaLines, featured review) closed into full circles: fireworks
const BURSTS = [
  { cx: 318, cy: 128, r: 96, rays: 28, delay: 0.3 },
  { cx: 178, cy: 62, r: 46, rays: 18, delay: 0.7 },
  { cx: 412, cy: 226, r: 36, rays: 16, delay: 1 },
];

export default function Fireworks({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 460 300" fill="none" aria-hidden="true">
      {BURSTS.map(({ cx, cy, r, rays, delay }) => (
        <g key={cx} className={styles.burst} style={{ animationDelay: `${delay}s` }}>
          {Array.from({ length: rays }, (_, i) => {
            const angle = (i / rays) * Math.PI * 2;
            const end = i % 2 ? r * 0.72 : r;
            const x = Math.cos(angle);
            const y = Math.sin(angle);
            return (
              <g key={i}>
                <line
                  x1={cx + x * r * 0.2} y1={cy + y * r * 0.2}
                  x2={cx + x * end} y2={cy + y * end}
                  stroke="currentColor"
                />
                <circle cx={cx + x * (end + 5)} cy={cy + y * (end + 5)} r="1.4" fill="currentColor" />
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}
