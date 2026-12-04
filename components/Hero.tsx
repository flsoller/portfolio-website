import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div>
        <p className={styles.eyebrow}>
          ● Florian Soller — Team Lead, MSA Grid AI &amp; Core · Safety io · Berlin
        </p>
        <h1 className={styles.title}>
          I lead AI and platform teams, and <b>build backend systems</b>.
        </h1>
        <p className={styles.lead}>
          Team Lead at Safety io, hands-on with AWS serverless, event-driven platforms,
          agentic AI on Bedrock, and PostgreSQL.
        </p>
      </div>

      <pre className={styles.record} aria-label="Profile summary">
        <span className={styles.k}>{'{'}</span>{'\n'}
        {'  '}<span className={styles.k}>&quot;role&quot;:</span> <span className={styles.s}>&quot;team_lead&quot;</span>,{'\n'}
        {'  '}<span className={styles.k}>&quot;teams&quot;:</span> [<span className={styles.s}>&quot;grid-ai&quot;</span>, <span className={styles.s}>&quot;grid-core&quot;</span>],{'\n'}
        {'  '}<span className={styles.k}>&quot;handsOn&quot;:</span> <span className={styles.n}>true</span>,{'\n'}
        {'  '}<span className={styles.k}>&quot;yearsInProd&quot;:</span> <span className={styles.n}>5</span>,{'\n'}
        {'  '}<span className={styles.k}>&quot;stack&quot;:</span> [<span className={styles.s}>&quot;aws&quot;</span>, <span className={styles.s}>&quot;node&quot;</span>,{'\n'}
        {'    '}<span className={styles.s}>&quot;typescript&quot;</span>, <span className={styles.s}>&quot;postgres&quot;</span>],{'\n'}
        {'  '}<span className={styles.k}>&quot;onFailure&quot;:</span> <span className={styles.s}>&quot;retry, then DLQ&quot;</span>{'\n'}
        <span className={styles.k}>{'}'}</span>
      </pre>
    </section>
  );
}
