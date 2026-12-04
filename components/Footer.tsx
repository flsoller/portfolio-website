import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>© {new Date().getFullYear()} Florian Soller · eof</span>
        <span className={styles.links}>
          <a href="https://github.com/flsoller" target="_blank" rel="noopener noreferrer">
            github
          </a>
          <a href="https://www.linkedin.com/in/floriansoller/" target="_blank" rel="noopener noreferrer">
            linkedin
          </a>
        </span>
      </div>
    </footer>
  );
}
