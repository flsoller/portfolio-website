import { Metadata } from 'next';
import { getAllPosts } from '@/lib/posts';
import PostRecord from '@/components/PostRecord';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Technical Writing | Florian Soller',
  description: 'Technical posts about AWS services, backend development, and cloud architecture.',
};

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <main className="container">
      <header className={styles.header}>
        <p className={styles.eyebrow}>
          writing · {posts.length} {posts.length === 1 ? 'record' : 'records'}
        </p>
        <h1 className={styles.title}>Technical writing</h1>
        <p className={styles.lead}>
          Occasional posts about technical challenges, AWS services, and backend development.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className={styles.empty}>No records yet.</p>
      ) : (
        <div className={styles.list}>
          {posts.map((post, index) => (
            <PostRecord key={post.slug} post={post} seq={posts.length - index} headingLevel="h2" />
          ))}
        </div>
      )}
    </main>
  );
}
