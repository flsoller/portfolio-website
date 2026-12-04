import Link from 'next/link';
import { tokistack } from '@/lib/project';
import SectionHead from './SectionHead';
import ArchGrid from './ArchGrid';
import styles from './ProjectPreview.module.css';

export default function ProjectPreview() {
  return (
    <section id="project" className={styles.section}>
      <SectionHead title="Project" meta={`status: ${tokistack.status}`} />
      <div className={styles.head}>
        <div>
          <h3 className={styles.name}>{tokistack.name}</h3>
          <p className={styles.pitch}>{tokistack.pitch}</p>
        </div>
        <div className={styles.links}>
          <a className="btn" href={tokistack.links.site} target="_blank" rel="noopener noreferrer">
            tokistack.com ↗
          </a>
          <a className="btn" href={tokistack.links.source} target="_blank" rel="noopener noreferrer">
            source ↗
          </a>
        </div>
      </div>
      <ArchGrid variant="summary" />
      <Link href="/project" className={styles.more}>
        full project details →
      </Link>
    </section>
  );
}
