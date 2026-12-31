import styles from './Snow.module.scss';

const FLAKE_COUNT = 22;

// Fixed pseudo-random spread, so flakes don't jump when the modal re-renders
const flakes = Array.from({ length: FLAKE_COUNT }, (_, i) => ({
  left: `${(i * 37 + 5) % 100}%`,
  size: `${2 + (i % 3)}px`,
  duration: `${11 + ((i * 5) % 9)}s`,
  delay: `${-((i * 7) % 20)}s`,
}));

export default function Snow() {
  return (
    <div className={styles.snow} aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
        />
      ))}
    </div>
  );
}
