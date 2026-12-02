📖 Álbum de fotos em forma de livro

Um álbum que abre como um livro de verdade, com as páginas virando sozinhas, como na abertura de um filme. Você não precisa enviar fotos por nenhum botão: basta colar uma linha de código para cada foto, e o álbum cria as páginas sozinho.

1. O que tem na pasta
album/
├── index.html      ← a estrutura da página (não precisa mexer)
├── style.css       ← cores e visual (só mexa se quiser mudar as cores)
├── script.js       ← ★ AQUI você coloca suas fotos e textos ★
├── README.md       ← este guia
└── fotos/          ← AQUI você guarda suas imagens
    ├── exemplo-1.svg
    └── ... (exemplos; pode apagar)

Para ver o álbum, abra o index.html com dois cliques (ele abre no navegador). Precisa de internet apenas para carregar as fontes bonitas.

2. Como adicionar uma foto (passo a passo)
Passo 1 — Coloque a imagem na pasta fotos

Copie sua foto para dentro da pasta fotos. Dê um nome simples, sem espaços e sem acentos. Exemplos bons: gramado.jpg, praia-2025.jpg, foto3.png.

Passo 2 — Abra o script.js com o Bloco de Notas

(ou o VS Code, se tiver). Procure o trecho que diz SUAS LINHAS COMEÇAM AQUI.

Passo 3 — Copie uma linha e cole logo abaixo da última

Esta é a linha padrão. Copie, cole e troque o que estiver entre aspas:

js
{ data: "2025-02-14", local: "Gramado", mini: "Lago Negro", foto: "fotos/gramado.jpg", texto: "Nosso primeiro dia de frio." },
Passo 4 — Salve o arquivo e atualize a página

Aperte F5 no navegador. Pronto: a página nova foi criada sozinha, já com número, data, foto, texto e nos créditos finais.

3. O que é cada parte da linha
Campo	O que colocar	Exemplo	Pode ficar vazio?
data	Quando foi, no formato ANO-MÊS-DIA	"2025-02-14"	Sim ("")
local	A cidade ou lugar principal (é o título grande)	"Gramado"	Não
mini	O cantinho exato do lugar	"Lago Negro"	Sim ("")
foto	O caminho da imagem	"fotos/gramado.jpg"	Sim (a página fica só com texto)
texto	A história desse dia	"Tomamos chocolate quente."	Sim ("")

Regras que evitam erro (importante!):

A linha começa com { e termina com }, — não esqueça a vírgula no final.
Tudo precisa ficar na mesma linha. Para pular de linha dentro do texto, escreva \n: texto: "Primeira frase.\nSegunda frase."
Se quiser usar aspas dentro do texto, use aspas simples (') ou escreva \".
Para tirar uma foto do álbum, apague a linha dela, ou coloque // no começo da linha: // { data: "2025-02-14", ... },
Para ter várias fotos do mesmo lugar, repita a linha (cada linha vira uma página).
Exemplo completo (como a lista fica)
js
const LEMBRANCAS = [

  { data: "2025-02-14", local: "Gramado", mini: "Lago Negro", foto: "fotos/gramado.jpg", texto: "O dia em que o frio chegou." },
  { data: "2025-06-20", local: "Curitiba", mini: "Jardim Botânico", foto: "fotos/curitiba.jpg", texto: "Caminhamos o dia inteiro sem pressa." },
  { data: "2025-09-07", local: "Guarapuava", mini: "", foto: "fotos/piquenique.jpg", texto: "Um domingo simples.\nO melhor passeio é o mais tranquilo." },

];
4. Usando fotos da internet (opcional)

Em vez de um arquivo da pasta, você pode colocar o endereço completo da imagem:

js
foto: "https://exemplo.com/minha-foto.jpg"

Atenção: se o site tirar a imagem do ar, ela some do álbum. Para guardar de verdade, prefira baixar a foto e colocar na pasta fotos.

5. Mudando o título, as frases e o comportamento

No começo do script.js, na parte TEXTOS E COMPORTAMENTO DO ÁLBUM (o bloco CONFIG):

Opção	O que faz
titulo	Título da capa e da abertura
frase	Frase da capa e da abertura
introAbertura	Primeira frase da tela escura do início
mensagemFinal	Texto da contracapa (\n pula linha)
subtituloCreditos / mensagemCreditos	Textos dos créditos finais
abertura	true = começa com a tela escura e o título · false = abre direto no livro
tocarSozinho	true = as páginas passam sozinhas · false = você vira com as setas
tempoPorPagina	Tempo em cada página, em milissegundos (4800 = 4,8 segundos)
ordenarPorData	true = ordena pela data · false = segue a ordem da sua lista
6. Mudando as cores

Abra o style.css e procure 1. CORES E TAMANHOS. As cores principais são:

css
--azul:      #7f95e8;   /* azul suave */
--lavanda:   #a98be0;   /* roxo lavanda */
--rosa:      #e58aa8;   /* rosa */
--ameixa:    #3a2766;   /* roxo escuro (capa) */

Para trocar por vermelho, por exemplo, use --ameixa: #7a1230; e --rosa: #e5546f;. Procure cores novas em: https://htmlcolorcodes.com

7. Como usar o álbum
Ação	Computador	Celular
Virar a página	Setas ← e → do teclado, ou os botões ‹ ›	Arrastar o dedo para o lado, ou os botões ‹ ›
Pausar / continuar	Barra de espaço, ou o botão ❚❚ / ▶	Botão ❚❚ / ▶
Rever do começo	Botão ⟲	Botão ⟲
Pular a abertura	Botão Pular ›	Botão Pular ›

Quando as páginas acabam, os créditos finais sobem na tela com a lista dos lugares.

8. Quero ver no celular. Como faço?

Abrir a pasta direto no celular costuma não funcionar (o celular não encontra as fotos). As duas formas mais fáceis:

Hospedar de graça: coloque a pasta inteira em um site gratuito, como Netlify Drop (https://app.netlify.com/drop, basta arrastar a pasta) ou GitHub Pages. Você recebe um link para abrir em qualquer aparelho.
Enviar a pasta compactada (.zip) e abrir no computador.
9. Se algo der errado
Problema	Como resolver
Aparece "Não encontrei a foto: fotos/..." no lugar da imagem	O caminho está errado. Confira se o nome é exatamente igual ao do arquivo (letras maiúsculas/minúsculas e a extensão: .jpg, .png…) e se a imagem está dentro da pasta fotos.
O álbum abre vazio ou a tela fica preta	Quase sempre é uma vírgula faltando ou uma aspa sem fechar em alguma linha. Compare a linha com o exemplo acima. Dica: aperte F12 no navegador e abra a aba Console; ele mostra em qual linha está o erro.
Uma foto aparece sem texto/data	Você deixou o campo vazio ("") — está certo! Preencha se quiser.
As letras bonitas não aparecem	As fontes vêm da internet. Conecte-se e atualize a página.
A foto está pesada e demora	Reduza a imagem antes (ideal: até 1600 pixels de largura, em .jpg).

Boa viagem pelas lembranças! 💜