import styles from './CardLivro.module.css';

function CardLivro({ imagem, titulo, autor, descricao, generos }) {
  return (
    <div className={styles.card}>
      <img className={styles.imagem} src={imagem} alt={titulo} />
      <h3 className={styles.titulo}>{titulo}</h3>
      <p className={styles.autor}>{autor}</p>
      <p>{descricao}</p>
      <ul className={styles.generos}>
        {generos.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>
    </div>
  );
}

export default CardLivro;
