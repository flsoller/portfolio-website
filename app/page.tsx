import Hero from '@/components/Hero';
import Career from '@/components/Career';
import ProjectPreview from '@/components/ProjectPreview';
import WritingPreview from '@/components/WritingPreview';
import StructuredData from '@/components/StructuredData';

export default function Home() {
  const personData = {
    '@type': 'Person',
    name: 'Florian Soller',
    jobTitle: 'Team Lead',
    worksFor: {
      '@type': 'Organization',
      name: 'Safety io',
    },
    description: 'Team Lead for MSA Grid AI & Core at Safety io. Hands-on with AWS serverless architectures, event-driven platforms, agentic AI on Bedrock, and PostgreSQL.',
    url: 'https://flsoller.dev',
    sameAs: [
      'https://github.com/flsoller',
      'https://www.linkedin.com/in/floriansoller/',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Berlin',
      addressCountry: 'Germany',
    },
    knowsAbout: [
      'AWS',
      'Serverless Architecture',
      'Node.js',
      'TypeScript',
      'PostgreSQL',
      'Lambda Functions',
      'API Design',
      'AWS Bedrock',
      'Event-Driven Architecture',
      'Backend Development',
      'Engineering Leadership',
    ],
  };

  const websiteData = {
    '@type': 'WebSite',
    name: 'Florian Soller',
    url: 'https://flsoller.dev',
    description: 'Personal web presence of Florian Soller, Team Lead and backend engineer specializing in AWS.',
    author: {
      '@type': 'Person',
      name: 'Florian Soller',
    },
  };

  return (
    <>
      <StructuredData data={personData} />
      <StructuredData data={websiteData} />
      <main className="container">
        <Hero />
        <WritingPreview />
        <Career />
        <ProjectPreview />
      </main>
    </>
  );
}
