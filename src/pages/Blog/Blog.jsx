import styles from './Blog.module.css';

function Blog() {
  return (
    <section className={styles.equipe}>
      <h1>Nossa Equipe</h1>
      <div className={styles.membros}>
        <div className={styles.membro}>
          <div className={styles.fotoPlaceholder}>🏄</div>
          <h4>Yago Smirelli</h4>
        </div>
        <div className={styles.membro}>
          <div className={styles.fotoPlaceholder}>🌊</div>
          <h4>Lucas Folt</h4>
        </div>
      </div>
    </section>
  );
}

export default Blog;
