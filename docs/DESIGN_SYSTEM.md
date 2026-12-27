# Sistema de design

Versão viva em `/sistema`, só em local. Os valores estão em `src/jardim/styles/jardim.css`.

## Princípio
A fotografia manda, o preto escreve e a cor aparece pouco. Da referência editorial ficam a escala do logótipo, as linhas finas e a grelha de imagens grandes. O logótipo e a identidade da Vogue não são usados.

## Cor
| Nome | Token | Valor | Uso |
| --- | --- | --- | --- |
| Papel | `--paper` | `#FFFFFF` | Fundo |
| Tinta | `--ink` | `#000000` | Títulos, texto, linhas fortes |
| Grafite | `--grey` | `#595959` | Texto secundário |
| Linha | `--line` | `#D9D9D9` | Separadores |
| Lavanda | `--lavender` | `#6F638C` | Estados, foco, página atual |
| Azeitona | `--olive` | `#5F6442` | Tipo de registo no diário |

## Tipografia
- **Playfair** (300 a 450): logótipo e títulos. O contraste aumenta com o tamanho.
- **Hanken Grotesk** (400 e 500): navegação, texto e legendas.
- Ambas têm licença aberta (OFL) e estão em `src/jardim/fonts/`, sem pedidos a terceiros.

| Papel | Tamanho |
| --- | --- |
| Logótipo, início | 13,2% da largura, até 240 px |
| Título de página | 44 a 104 px |
| Título de secção | 34 a 60 px |
| Título de cartão | 25 a 30 px |
| Texto | 17 px (16 px no telemóvel) |
| Legenda | 13 px |

## Espaço e grelha
- Margem lateral `--gutter`: 16 a 56 px. Entre colunas `--gap`: 20 a 44 px. Entre secções `--section`: 80 a 176 px.
- Imagens encostadas à margem do ecrã nas aberturas; larguras e alturas desiguais nas coleções.
- Uma mudança de layout, aos 760 px.
- Cantos retos, sem sombras.

## Imagem
Proporções: 7:5 (abertura), 5:6 (topo de página e história), 4:5, 1:1 e 3:4 (cartões). As fotografias verticais da autora pedem recortes verticais.
Sem fotografia, entra uma impressão solar: silhuetas de plantas em SVG, com a etiqueta "Ilustração provisória".

## Componentes
`Header`, `Footer`, `Figure`, `Photogram`, `CollectionCard`, `JournalList`, `JournalEntry`, `Contact`.
Todas as classes começam por `j-`, para não chocarem com as do `App.css`.

## Movimento
Só a primeira imagem da página inicial se revela, devagar. Fica parada com `prefers-reduced-motion`.

## Voz
Português europeu, frases curtas. Sem alegações de saúde, preços, avaliações ou certificações por confirmar. Produto futuro: "Em breve".
