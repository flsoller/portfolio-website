import Link from 'next/link';
import { format } from 'date-fns';
import { PostMetadata } from '@/lib/types';
import styles from './PostRecord.module.css';

interface PostRecordProps {
  post: PostMetadata;
  seq: number;
  headingLevel?: 'h2' | 'h3';
}

export default function PostRecord({ post, seq, headingLevel: Heading = 'h3' }: PostRecordProps) {
  return (
    <Link href={`/writing/${post.slug}`} className={styles.post}>
      <span className={styles.meta}>
        <time dateTime={post.date}>{format(new Date(post.date), 'yyyy-MM-dd')}</time>
        {' · '}seq {String(seq).padStart(6, '0')}
      </span>
      <Heading className={styles.title}>{post.title}</Heading>
      <p className={styles.description}>{post.description}</p>
      {post.tags && post.tags.length > 0 && (
        <div className={styles.tags}>
          {post.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
