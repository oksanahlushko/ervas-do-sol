import { Link } from 'react-router-dom';
import { collections } from '../content/collections.js';
import { site } from '../content/site.js';
import CollectionCard from '../components/CollectionCard.jsx';
import Figure from '../components/Figure.jsx';
import { JournalEntry } from '../components/Journal.jsx';
import { journal } from '../content/journal.js';

const colours = [
  ['Papel', '#FFFFFF', '--paper', 'Fundo de todas as páginas'],
  ['Tinta', '#000000', '--ink', 'Títulos, texto e linhas fortes'],
  ['Grafite', '#595959', '--grey', 'Texto secundário e legendas'],
  ['Linha', '#D9D9D9', '--line', 'Linhas finas de separação'],
  ['Lavanda', '#6F638C', '--lavender', 'Estados, foco e página atual'],
  ['Azeitona', '#5F6442', '--olive', 'Tipo de registo no diário'],
];
const type = [
  ['Logótipo', 'j-wordmark-sample', 'Ervas do Sol', 'Playfair 300, maiúsculas'],
  ['Título de página', 'j-t1', 'Aromas do Jardim', 'Playfair 400, 44 a 104 px'],
  ['Título de secção', 'j-t2', 'Diário do jardim', 'Playfair 400, 34 a 60 px'],
  ['Título de cartão', 'j-t3', 'Saquinhos de lavanda', 'Playfair 450, 25 a 30 px'],
  ['Texto', 'j-t4', 'Planto, colho, seco e preparo em pequenas quantidades.', 'Hanken Grotesk 400, 17 px'],
  ['Legenda', 'j-t5', 'Ilustração provisória.', 'Hanken Grotesk 400, 13 px'],
];

export default function System() {
  return (
    <div className="j-system">
      <h1>Sistema de design</h1>
      <p className="j-lead">A fotografia manda, o preto escreve e a cor aparece pouco. Página de trabalho, visível só em modo de pré-visualização.</p>

      <h2>Cor</h2>
      <ul className="j-swatches">
        {colours.map(([name, hex, token, use]) => (
          <li key={token}><i style={{ background: hex }} /><b>{name}</b><span>{hex}</span><code>{token}</code><span>{use}</span></li>
        ))}
      </ul>

      <h2>Tipografia</h2>
      <dl className="j-types">
        {type.map(([name, cls, sample, spec]) => (
          <div key={name}><dt>{name}<span>{spec}</span></dt><dd className={cls}>{sample}</dd></div>
        ))}
      </dl>

      <h2>Impressões solares</h2>
      <p className="j-lead">Silhuetas de plantas em lavanda, azeitona e lavanda clara. Ocupam o lugar das fotografias até estas chegarem e trazem sempre a indicação "Ilustração provisória".</p>
      <div className="j-trio">
        <Figure id="ramos" /><Figure id="infusoes" /><Figure id="alecrim" />
      </div>

      <h2>Componentes</h2>
      <div className="j-trio">
        <div><h3>Cartão de coleção</h3><CollectionCard collection={collections[0]} ratio={[4, 5]} /></div>
        <div><h3>Registo do diário</h3><JournalEntry entry={journal[0]} ratio={[4, 5]} /></div>
        <div>
          <h3>Ligação e estado</h3>
          <p><Link className="j-more" to={site.home}>Entrar no jardim</Link></p>
          <p className="j-status">Em breve</p>
        </div>
      </div>

      <h2>Regras</h2>
      <ul className="j-rules">
        <li>Fundo branco. A cor vive nas imagens, nos estados e nos detalhes.</li>
        <li>Cantos retos, sem sombras. Uma linha fina separa, o espaço faz o resto.</li>
        <li>Fotografias grandes, em proporções diferentes: 7:5, 5:6, 4:5, 3:4 e 1:1.</li>
        <li>Uma só animação: a primeira imagem revela-se devagar, como uma impressão ao sol. Fica parada para quem prefere menos movimento.</li>
        <li>Português europeu, frases curtas, sem promessas de saúde, preços ou certificações por confirmar.</li>
      </ul>
    </div>
  );
}
