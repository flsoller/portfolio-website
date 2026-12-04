import styles from './SectionHead.module.css';

interface SectionHeadProps {
  title: string;
  meta?: string;
  as?: 'h1' | 'h2';
}

export default function SectionHead({ title, meta, as: Heading = 'h2' }: SectionHeadProps) {
  return (
    <div className={styles.head}>
      <Heading className={styles.title}>{title}</Heading>
      <span className={styles.fill} aria-hidden="true" />
      {meta && <span className={styles.meta}>{meta}</span>}
    </div>
  );
}
