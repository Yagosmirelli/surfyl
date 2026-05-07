import styles from './Sobre.module.css';

function Sobre() {
  return (
    <section className={styles.container}>
      <h1>Sobre Nós</h1>
      <p className={styles.descricao}>
        A Surf YL nasceu do amor pelas ondas e pela cultura do surf.
      </p>

      <div className={styles.mvvGrid}>
        <div className={styles.item}>
          <h3>🌊 Missão</h3>
          <p>Levar o melhor equipamento de surf para cada atleta.</p>
        </div>
        <div className={styles.item}>
          <h3>🏄 Visão</h3>
          <p>Ser a maior loja de surf do Brasil até 2030.</p>
        </div>
        <div className={styles.item}>
          <h3>🤙 Valores</h3>
          <p>Paixão pelas ondas, qualidade e respeito ao oceano.</p>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
