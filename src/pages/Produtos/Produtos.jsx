import styles from './Produtos.module.css';

function Produtos() {
  const listaProdutos = [
    { id: 1, nome: "Pranchas Shortboard", desc: "Pranchas ágeis para ondas rápidas e manobras." },
    { id: 2, nome: "Pranchas Longboard", desc: "Clássicas e estáveis para ondas suaves." },
    { id: 3, nome: "Wetsuits", desc: "Trajes de neoprene para todas as temperaturas." },
    { id: 4, nome: "Acessórios", desc: "Leashes, quilhas, wax e muito mais." }
  ];

  return (
    <section>
      <h1>Nossos Produtos</h1>
      <div className={styles.lista}>
        {listaProdutos.map(p => (
          <div key={p.id} className={styles.produtoCard}>
            <h3>{p.nome}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Produtos;
