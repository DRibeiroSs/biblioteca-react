import CardLivro from '../components/CardLivro';
import livro1 from '../assets/livro1.svg';
import livro2 from '../assets/livro2.svg';
import livro3 from '../assets/livro3.svg';
import styles from './Catalogo.module.css';

function Catalogo() {
  return (
    <main className={styles.container}>
      <h2>Catálogo</h2>
      <div className={styles.lista}>
        <CardLivro
          imagem={livro1}
          titulo="Dom Casmurro"
          autor="Machado de Assis"
          descricao="Romance sobre ciúme e dúvida de Bentinho."
          generos={['Romance', 'Realismo']}
        />
        <CardLivro
          imagem={livro2}
          titulo="O Cortiço"
          autor="Aluísio Azevedo"
          descricao="Retrato da vida em um cortiço no Rio de Janeiro."
          generos={['Romance', 'Naturalismo']}
        />
        <CardLivro
          imagem={livro3}
          titulo="Iracema"
          autor="José de Alencar"
          descricao="Lenda sobre o encontro entre indígenas e colonizadores."
          generos={['Romance', 'Romantismo']}
        />
      </div>
    </main>
  );
}

export default Catalogo;
