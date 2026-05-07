import Card from '../../components/Card/Card';
import styles from './Home.module.css';

function Home() {
  const destaques = [
    { id: 1, t: "🌊 Qualidade", d: "Pranchas e acessórios premium para surfistas." },
    { id: 2, t: "💲 Preço", d: "Os melhores preços do mercado de surf." },
    { id: 3, t: "🤙 Suporte", d: "Equipe especializada para te ajudar." }
  ];

  return (
    <section className={styles.homeContainer}>
      <h1>Bem-vindo à Surf YL</h1>
      <p>Tudo o que você precisa para dominar as ondas.</p>
      <div className={styles.grid}>
        {destaques.map(item => (
          <Card key={item.id} titulo={item.t} descricao={item.d} />
        ))}
      </div>
    </section>
  );
}

export default Home;
