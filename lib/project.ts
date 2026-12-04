export const tokistack = {
  name: 'tokistack',
  status: 'in_development',
  links: {
    site: 'https://tokistack.com',
    app: 'https://app.tokistack.com',
    source: 'https://github.com/CodrinoApps/tokistack',
  },
  pitch:
    'Working-time recording for teams on trust-based hours, without surveillance. TypeScript and Rust on AWS Lambda, all in one monorepo.',
  architecture: [
    {
      key: 'api',
      title: 'Backend & API',
      summary: ['TypeScript + Rust Lambdas', 'API Gateway + authorizer', 'Better Auth', 'OpenTelemetry'],
      details: [
        'TypeScript Lambdas for the API and auth (Node 24, ARM64)',
        'Rust Lambda and CLI for admin operations',
        'API Gateway with a Lambda authorizer',
        'Better Auth with organizations for multi-tenancy',
        'Structured logging, OpenTelemetry tracing in Rust',
      ],
    },
    {
      key: 'infra',
      title: 'AWS Infrastructure & DevOps',
      summary: ['AWS CDK', 'Terraform → Cloudflare', 'GitHub Actions', '1-click releases'],
      details: [
        'AWS CDK stacks for artifacts, API and admin',
        'S3 for Lambda deployment artifacts',
        'Terraform-managed Cloudflare',
        'GitHub Actions for CI, deploys and migrations',
        'Turborepo + pnpm next to a Cargo workspace',
        '1-click releases with generated changelogs',
      ],
    },
    {
      key: 'data',
      title: 'Database & Data Layer',
      summary: ['Neon Postgres 17', 'Drizzle + sqlx', 'Multi-tenant schema'],
      details: [
        'Neon serverless Postgres 17',
        'Drizzle ORM from TypeScript, sqlx from Rust',
        'Containerized migrator run from CI',
        'Multi-tenant schema, daily record as aggregate root',
      ],
    },
    {
      key: 'ui',
      title: 'User Interface Layer',
      summary: ['Angular 21', 'NgRx Signals', 'Custom UI library', 'Next.js marketing site'],
      details: [
        'Angular 21 SPA with standalone components',
        'NgRx Signals for state management',
        'Custom UI library with shared design tokens',
        'Next.js marketing site on Cloudflare Workers',
      ],
    },
  ],
  stack: [
    { group: 'aws', items: ['AWS CDK', 'Lambda', 'API Gateway', 'S3', 'SSM'] },
    { group: 'backend', items: ['TypeScript', 'Node.js', 'Rust', 'Better Auth', 'Zod'] },
    { group: 'data', items: ['Neon Postgres', 'Drizzle ORM', 'sqlx'] },
    { group: 'tooling', items: ['GitHub Actions', 'Terraform', 'Turborepo', 'pnpm', 'Cargo', 'Jest', 'Vitest'] },
    { group: 'frontend', items: ['Angular', 'NgRx Signals', 'Next.js', 'Cloudflare Workers'] },
  ],
} as const;
