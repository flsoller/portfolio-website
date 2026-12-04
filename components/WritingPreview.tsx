import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import SectionHead from './SectionHead';
import PostRecord from './PostRecord';
import styles from './WritingPreview.module.css';

export default function WritingPreview() {
  const posts = getAllPosts();
  const latestPost = posts[0];

  return (
    <section id="writing" className={styles.section}>
      <SectionHead
        title="Writing"
        meta={`${posts.length} ${posts.length === 1 ? 'record' : 'records'}`}
      />
      {latestPost ? (
        <PostRecord post={latestPost} seq={posts.length} />
      ) : (
        <p className={styles.empty}>No records yet.</p>
      )}
      {posts.length > 1 && (
        <Link href="/writing" className={styles.all}>
          all records →
        </Link>
      )}
    </section>
  );
}
