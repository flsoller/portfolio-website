import { Metadata } from 'next';
import { tokistack } from '@/lib/project';
import SectionHead from '@/components/SectionHead';
import ArchGrid from '@/components/ArchGrid';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Tokistack - Featured Project | Florian Soller',
  description: 'Working-time recording for teams on trust-based hours. Serverless on AWS with TypeScript, Rust, Angular and PostgreSQL.',
};

export default function ProjectPage() {
  return (
    <main className="container">
      <header className={styles.header}>
        <p className={styles.eyebrow}>project · status: {tokistack.status}</p>
        <h1 className={styles.title}>{tokistack.name}</h1>
        <p className={styles.lead}>
          Working-time recording for German teams on trust-based hours (Vertrauensarbeitszeit).
          Since the 2022 Federal Labour Court ruling, employers have to record working time. Tokistack
          aims to make those records hold up, without turning them into surveillance.
        </p>
        <p className={styles.lead}>
          It started as a request from a friend. It&apos;s also my showcase for clean code, solid testing
          and automated pipelines, all in one monorepo.
        </p>
        <div className={styles.links}>
          <a className="btn" href={tokistack.links.site} target="_blank" rel="noopener noreferrer">
            tokistack.com ↗
          </a>
          <a className="btn" href={tokistack.links.app} target="_blank" rel="noopener noreferrer">
            app ↗
          </a>
          <a className="btn" href={tokistack.links.source} target="_blank" rel="noopener noreferrer">
            source ↗
          </a>
        </div>
      </header>

      <section className={styles.section}>
        <SectionHead title="Architecture" meta="4 layers" />
        <ArchGrid variant="detail" />
      </section>

      <section className={styles.section}>
        <SectionHead title="Technical stack" />
        <dl className={styles.stack}>
          {tokistack.stack.map(({ group, items }) => (
            <div key={group} className={styles.stackRow}>
              <dt>{group}</dt>
              <dd>
                {items.map((item) => (
                  <span key={item} className={styles.tag}>
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section}>
        <SectionHead title="Architecture highlights" />
        <div className={styles.prose}>
          <p>
            Serverless-first: all compute runs in Lambda. TypeScript handles the API and authentication,
            and a Rust Lambda with a companion CLI handles admin tasks such as inviting users from the
            waitlist. A custom authorizer Lambda on API Gateway guards access.
          </p>
          <p>
            The data model follows the law rather than a typical timesheet: the daily record is the aggregate
            root, with breaks and absences in the same stream. It lives in Neon Postgres and is accessed through
            Drizzle from TypeScript and sqlx from Rust. The Angular frontend talks to the API through API Gateway.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <SectionHead title="Current status" meta={tokistack.status} />
        <div className={styles.prose}>
          <p>
            In development and working towards a first release. The marketing site at tokistack.com is live,
            with a development partner program and free working-time calculators for break and rest periods.
          </p>
        </div>
      </section>
    </main>
  );
}
