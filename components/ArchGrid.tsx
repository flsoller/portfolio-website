import { tokistack } from '@/lib/project';
import styles from './ArchGrid.module.css';

interface ArchGridProps {
  /** summary: short bullets with code-style labels; detail: full titles and bullets */
  variant: 'summary' | 'detail';
}

export default function ArchGrid({ variant }: ArchGridProps) {
  return (
    <div className={`${styles.grid} ${variant === 'detail' ? styles.detail : ''}`}>
      {tokistack.architecture.map((area) => (
        <div key={area.key} className={styles.cell}>
          <h4 className={styles.label}>
            {variant === 'summary' ? `// ${area.key}` : area.title}
          </h4>
          <ul className={styles.list}>
            {(variant === 'summary' ? area.summary : area.details).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
