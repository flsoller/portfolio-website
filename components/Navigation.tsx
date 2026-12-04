'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navigation.module.css';

const links = [
  { href: '/writing', label: 'writing' },
  { href: '/#career', label: 'career' },
  { href: '/project', label: 'project' },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.id}>
          <span className="pulse" aria-hidden="true" />
          <span className={styles.name}>flsoller.dev</span>
        </Link>
        <nav aria-label="Main">
          <ul className={styles.list}>
            {links.map(({ href, label }) => {
              const active = !href.startsWith('/#') && pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={active ? styles.active : undefined}
                    aria-current={active ? 'page' : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
