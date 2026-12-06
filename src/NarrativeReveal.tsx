import type { CSSProperties } from 'react';
import { useTextAnimation } from './TextAnimationContext';
import styles from './styles.module.css';

const SR_ONLY_STYLE: CSSProperties = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
  border: 0,
};

export default function NarrativeReveal({
  text,
  delayBase = 0,
  className,
  style,
}: {
  text: string;
  delayBase?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const { narrativePreset, replayVersion } = useTextAnimation();
  const rootClassName = className ?? styles['p-23'];

  if (narrativePreset.mode === 'block') {
    return (
      <div
        key={`block-${narrativePreset.id}-${replayVersion}`}
        className={rootClassName}
        data-narrative-reveal=""
        data-reveal=""
        style={{
          ...style,
          '--narrative-delay': `${delayBase}ms`,
        } as CSSProperties}
      >
        {text}
      </div>
    );
  }

  const words = text.split(' ');

  if (narrativePreset.mode === 'word') {
    return (
      <div
        key={`word-${narrativePreset.id}-${replayVersion}`}
        className={rootClassName}
        data-reveal-group=""
        style={{ position: 'relative', ...style }}
      >
        <span style={SR_ONLY_STYLE}>{text}</span>
        <span aria-hidden="true">
          {words.map((word, wIdx) => {
            const delay =
              delayBase +
              Math.min(wIdx * narrativePreset.staggerMs, narrativePreset.maxDelayMs);
            return (
              <span key={`${word}-${wIdx}`}>
                <span
                  data-narrative-reveal=""
                  data-reveal=""
                  style={{
                    display: 'inline-block',
                    '--narrative-delay': `${delay}ms`,
                  } as CSSProperties}
                >
                  {word}
                </span>
                {wIdx < words.length - 1 ? ' ' : ''}
              </span>
            );
          })}
        </span>
      </div>
    );
  }

  let charIndex = 0;

  return (
    <div
      key={`char-${narrativePreset.id}-${replayVersion}`}
      className={rootClassName}
      data-reveal-group=""
      style={{ position: 'relative', ...style }}
    >
      <span style={SR_ONLY_STYLE}>{text}</span>
      <span aria-hidden="true">
        {words.map((word, wIdx) => (
          <span key={`${word}-${wIdx}`}>
            <div
              className={styles['span-5']}
              style={{ width: 'auto', display: 'inline-block' }}
            >
              {word.split('').map((ch, cIdx) => {
                const idx = charIndex++;
                const delay =
                  delayBase +
                  Math.min(
                    idx * narrativePreset.staggerMs,
                    narrativePreset.maxDelayMs,
                  );
                return (
                  <span
                    key={`${ch}-${cIdx}`}
                    data-narrative-reveal=""
                    data-reveal=""
                    style={{
                      display: 'inline-block',
                      '--narrative-delay': `${delay}ms`,
                    } as CSSProperties}
                  >
                    {ch}
                  </span>
                );
              })}
            </div>
            {wIdx < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </div>
  );
}
