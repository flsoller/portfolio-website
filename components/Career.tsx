import { CSSProperties, ReactNode } from 'react';
import SectionHead from './SectionHead';
import styles from './Career.module.css';

type ServiceCategory = 'compute' | 'ml' | 'analytics' | 'integration' | 'database' | 'networking' | 'other';

interface Service {
  name: string;
  category: ServiceCategory;
}

interface Metric {
  value: string;
  label: string;
}

interface Achievement {
  title: string;
  description: string;
  services: Service[];
  metrics?: Metric[];
}

interface Role {
  title: string;
  from: string;
  to?: string;
  team?: string;
  summary?: ReactNode;
  achievements?: Achievement[];
}

const roles: Role[] = [
  {
    title: 'Team Lead',
    from: '2026-07',
    team: 'MSA Grid AI & Core',
    summary: (
      <>
        Leading the <b>AI team</b>, building our first customer-facing agentic product, and the{' '}
        <b>Core team</b>, which owns foundational infrastructure and shared services.
      </>
    ),
    achievements: [
      {
        title: 'Growing Angular developers into solutions engineers',
        description:
          'Driving a shift from specialized frontend roles to end-to-end ownership, as AI changes what the job asks for. Developer happiness is up, and the former frontend developers are now revamping how we deliver our web app via CloudFront.',
        services: [
          { name: 'angular', category: 'other' },
          { name: 'cloudfront', category: 'networking' },
        ],
      },
      {
        title: 'Software factory for agentic code review and ticket work',
        description:
          'Agents that review code and implement Jira tickets: a Copilot SDK worker on Bedrock AgentCore Runtime, orchestrated by Step Functions behind API Gateway and Lambda. Prototype, in trial across the company.',
        services: [
          { name: 'bedrock agentcore', category: 'ml' },
          { name: 'step functions', category: 'integration' },
          { name: 'api gateway', category: 'integration' },
          { name: 'lambda', category: 'compute' },
          { name: 'copilot sdk', category: 'other' },
        ],
        metrics: [{ value: '4', label: 'projects in trial' }],
      },
      {
        title: 'Skills and agents for implementation and review',
        description:
          'Built the skills and agents behind our implementation, review and ticket-refinement workflows, now the foundation for several projects. Faster cycle times and higher throughput than manually orchestrated work.',
        services: [
          { name: 'agent skills', category: 'other' },
          { name: 'subagents', category: 'other' },
        ],
      },
    ],
  },
  {
    title: 'Senior Software Developer',
    from: '2025-06',
    to: '2026-07',
    achievements: [
      {
        title: 'Company-first customer-facing AI product',
        description:
          'On-demand data analytics and insights delivered to users through an agentic workflow, with API Gateway response streaming.',
        services: [
          { name: 'bedrock agentcore', category: 'ml' },
          { name: 'api gateway', category: 'integration' },
          { name: 'lambda', category: 'compute' },
        ],
        metrics: [{ value: '1st', label: 'customer-facing AI' }],
      },
      {
        title: 'Event-driven foundation for splitting the monolith',
        description:
          'A foundational architecture on EventBridge that lets product teams develop features independently in their own domain.',
        services: [{ name: 'eventbridge', category: 'integration' }],
      },
    ],
  },
  {
    title: 'Software Developer',
    from: '2021-09',
    to: '2025-06',
    achievements: [
      {
        title: 'Kinesis stream processor, ECS → Lambda',
        description:
          'Migrated a legacy ECS-based processor to Lambda with Event Source Mapping, with headroom to scale horizontally.',
        services: [
          { name: 'kinesis', category: 'analytics' },
          { name: 'lambda', category: 'compute' },
        ],
        metrics: [
          { value: '−90%', label: 'processing delay' },
          { value: '500/s', label: 'throughput' },
        ],
      },
      {
        title: 'Safety-critical push notifications',
        description:
          'A mobile push notification service on Lambda and SNS that delivers safety-critical IoT messages to end users.',
        services: [
          { name: 'sns', category: 'integration' },
          { name: 'lambda', category: 'compute' },
        ],
      },
    ],
  },
];

const categoryColor: Record<ServiceCategory, string> = {
  compute: 'var(--svc-compute)',
  ml: 'var(--svc-ml)',
  analytics: 'var(--svc-analytics)',
  integration: 'var(--svc-integration)',
  database: 'var(--svc-database)',
  networking: 'var(--svc-networking)',
  other: 'var(--dim)',
};

export default function Career() {
  const firstYear = roles[roles.length - 1].from.slice(0, 4);

  return (
    <section id="career" className={styles.section}>
      <SectionHead
        title="Career records"
        meta={`Safety io · ${roles.length} roles · ${firstYear} → now`}
      />

      <div>
        {roles.map((role, index) => {
          const current = !role.to;
          return (
            <section
              key={role.title}
              className={`${styles.role} ${current ? styles.current : ''}`}
              aria-labelledby={`role-${index}`}
            >
              <div className={styles.head}>
                <div className={styles.when}>
                  {current && <span className="pulse" aria-hidden="true" />}
                  {role.from} → {role.to ?? 'now'}
                </div>
                <h3 id={`role-${index}`} className={styles.roleTitle}>
                  {role.title}
                </h3>
                {role.team && <div className={styles.team}>{role.team}</div>}
              </div>

              <div className={styles.body}>
                {role.summary && <p className={styles.summary}>{role.summary}</p>}
                {role.achievements?.map((achievement) => (
                  <article key={achievement.title} className={styles.record}>
                    <div>
                      <h4 className={styles.recordTitle}>{achievement.title}</h4>
                      <p className={styles.recordText}>{achievement.description}</p>
                      <ul className={styles.services} aria-label="Technologies">
                        {achievement.services.map((service) => (
                          <li
                            key={service.name}
                            className={styles.service}
                            style={{ '--c': categoryColor[service.category] } as CSSProperties}
                          >
                            {service.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {achievement.metrics && (
                      <dl className={styles.metrics}>
                        {achievement.metrics.map((metric) => (
                          <div key={metric.label}>
                            <dt>{metric.value}</dt>
                            <dd>{metric.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
