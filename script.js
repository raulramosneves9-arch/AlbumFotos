/* =====================================================================
   ÁLBUM CINEMATOGRÁFICO  —  script.js

   ★★★  A PARTE 1 (logo abaixo) É A ÚNICA QUE VOCÊ PRECISA EDITAR  ★★★
   Tudo o que vem depois da PARTE 2 é o "motor" do álbum: ele cria as
   páginas sozinho a partir da sua lista. Não precisa mexer.
   ===================================================================== */


/* =====================================================================
   PARTE 1 — SUAS CONFIGURAÇÕES E SUAS FOTOS
   ===================================================================== */

/* ---------- 1.1  TEXTOS E COMPORTAMENTO DO ÁLBUM ---------- */
/* Mude só o que está entre aspas (ou troque true/false). Não apague as vírgulas. */
const CONFIG = {
  titulo: "Nosso álbum",                                    // título na capa e na abertura
  frase: "Cada lugar guarda um pedaço da nossa história.",  // frase da capa e da abertura
  introAbertura: "Era uma vez…",                            // primeira frase da abertura
  dataInicio: "2025-11-15",                                 // data em que sua história começou (ANO-MÊS-DIA)
  mensagemFinal: "Com amor,\npara sempre.",                 // texto da contracapa (\n = quebra de linha)
  subtituloCreditos: "uma história de amor",                // subtítulo dos créditos finais
  mensagemCreditos: "Com todo o amor do mundo",             // última frase dos créditos

  abertura: true,         // true = começa com a tela escura e o título | false = abre direto no livro
  tocarSozinho: true,     // true = as páginas passam sozinhas | false = você vira com as setas
  tempoPorPagina: 4800,   // tempo mínimo em cada página, em milissegundos (4800 = 4,8 segundos)
  ordenarPorData: true    // true = ordena pela data (mais antiga primeiro) | false = usa a ordem da lista
};


/* ---------- 1.2  SUA LISTA DE FOTOS (cada linha = uma página do álbum) ---------- */
/*
  COMO ADICIONAR UMA FOTO — copie UMA linha e cole logo abaixo da última linha da lista:

    { data: "2025-02-14", local: "Gramado", mini: "Lago Negro", foto: "fotos/gramado.jpg", texto: "Nosso primeiro dia de frio." },

  O QUE É CADA CAMPO (todos ficam entre aspas, separados por vírgula):
    data  → quando foi, no formato ANO-MÊS-DIA (ex.: "2025-02-14"). Pode ficar "" (vazio).
    local → a cidade ou lugar principal. É o título grande da página.
    mini  → o cantinho exato (ex.: "Lago Negro"). Pode ficar "" (vazio).
    foto  → o caminho da imagem (ex.: "fotos/gramado.jpg"). Pode ficar "" (a página fica só com texto).
    texto → a história desse dia. Para pular linha dentro do texto, escreva \n
            Se precisar de aspas dentro do texto, use aspas simples (') ou escreva \"

  REGRAS IMPORTANTES:
    1. Cada linha começa com { e termina com },   ← não esqueça a vírgula no final!
    2. Tudo dentro de UMA linha só (não aperte Enter no meio do texto; use \n).
    3. Coloque as imagens na pasta "fotos", ao lado do index.html.
    4. Para tirar uma foto do álbum, apague a linha dela (ou coloque // no começo).
    5. Mais detalhes no README.md.
*/
const LEMBRANCAS = [

  // ▼▼▼ SUAS LINHAS COMEÇAM AQUI (apague os 4 exemplos abaixo quando quiser) ▼▼▼

  { data: "2025-02-14", local: "Gramado", mini: "Lago Negro", foto: "fotos/exemplo-1.svg", texto: "O dia em que o frio chegou e a gente só queria ficar pertinho. Tomamos chocolate quente e rimos de tudo." },
  { data: "2025-06-20", local: "Curitiba", mini: "Jardim Botânico", foto: "fotos/exemplo-2.svg", texto: "Caminhamos o dia inteiro sem pressa. Foi ali que percebi que qualquer lugar fica bonito com você." },
  { data: "2025-09-07", local: "Guarapuava", mini: "Parque das Araucárias", foto: "fotos/exemplo-3.svg", texto: "Um domingo simples, de piquenique e conversa boa.\nÀs vezes o melhor passeio é o mais tranquilo." },
  { data: "2025-12-31", local: "Praia de Camboriú", mini: "Calçadão", foto: "fotos/exemplo-4.svg", texto: "Virada de ano com os pés na areia. Fizemos mil pedidos, mas o melhor já tinha se realizado: estar juntos." },

  // ▲▲▲ SUAS LINHAS TERMINAM AQUI (cole novas linhas acima desta marca) ▲▲▲

];


/* =====================================================================
   PARTE 2 — O MOTOR DO ÁLBUM  (não precisa mexer daqui para baixo)
   ===================================================================== */

/* ---------- VARIÁVEIS ---------- */
let lembrancas = [];          // sua lista, já arrumada e pronta para uso
let atual = 0;                // quantas folhas já foram viradas (0 = livro fechado)
const duplo = true;           // o livro sempre mostra 2 páginas lado a lado
let tocando = false;          // o "filme" está passando sozinho?
let temporizador = null;      // relógio que vira a página sozinho
let filmeId = 0;              // identifica cada exibição, para cancelar a anterior
let faseCamera = 0;           // alterna o movimento da câmera (aproximar / afastar)
let pularEspera = null;       // função que encerra a abertura quando clicam em "Pular"

const $ = (id) => document.getElementById(id);
const livro = $("livro");
const dormir = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const ICONE_CORACAO = '<svg class="coracao" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.6 5 6 5c2.1 0 3.4 1.1 4.2 2.4.3.5.9.5 1.2 0C12.2 6.1 13.9 5 16 5c3.4 0 5.1 3.4 3.6 6.8C19.5 16.4 12 21 12 21z"/></svg>';
const ICONE_PINO = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';


/* ---------- FUNÇÕES AUXILIARES ---------- */

// Evita que textos com símbolos especiais (< > &) quebrem a página
function proteger(texto) {
  const div = document.createElement("div");
  div.textContent = texto || "";
  return div.innerHTML;
}

// Mesmo que acima, mas também protege aspas (usado em caminhos de imagem)
function atributo(texto) {
  return proteger(texto).replace(/"/g, "&quot;");
}

// Transforma "2025-02-14" em "14 de fevereiro de 2025".
// Se você escrever outra coisa (ex.: "Verão de 2024"), mostra do jeito que escreveu.
function formatarData(data, curta) {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data || "");
  if (!partes) return data || "";
  const opcoes = curta ? { month: "short", year: "numeric" } : { day: "numeric", month: "long", year: "numeric" };
  return new Date(partes[1], partes[2] - 1, partes[3]).toLocaleDateString("pt-BR", opcoes);
}

// Troca "\n" por quebra de linha na tela
function comQuebras(texto) {
  return proteger(texto).replace(/\n/g, "<br>");
}

// Pega a sua lista (LEMBRANCAS), completa campos vazios e ordena
function prepararLembrancas() {
  const lista = LEMBRANCAS.map((item, posicao) => ({
    data: item.data || "",
    local: item.local || "",
    mini: item.mini || "",
    foto: item.foto || "",
    texto: item.texto || "",
    posicao: posicao
  }));

  lista.forEach((item, i) => {
    if (!item.local) console.warn("Álbum: a linha número " + (i + 1) + " da lista não tem 'local'.");
  });

  if (CONFIG.ordenarPorData) {
    lista.sort((a, b) => {
      if (a.data && b.data) return a.data < b.data ? -1 : a.data > b.data ? 1 : a.posicao - b.posicao;
      if (a.data) return -1;   // quem tem data vem antes de quem não tem
      if (b.data) return 1;
      return a.posicao - b.posicao;
    });
  }
  return lista;
}


/* ---------- O CONTEÚDO DE CADA PÁGINA ---------- */

function htmlCapa() {
  return '<h1 id="titulo">' + proteger(CONFIG.titulo) + '</h1>' +
    '<p class="frase">' + proteger(CONFIG.frase) + '</p>' +
    ICONE_CORACAO.replace('class="coracao"', 'class="coracao" style="margin-bottom:1.4em"') +
    '<button class="botao-capa" data-acao="abrir">Abrir álbum</button>';
}

function htmlDedicatoria() {
  const total = lembrancas.length;
  if (total === 0) {
    return ICONE_CORACAO + '<h2>Este álbum está esperando a primeira foto.<br>Abra o script.js e adicione uma linha na lista.</h2>';
  }
  const primeira = lembrancas[0].data, ultima = lembrancas[total - 1].data;
  return ICONE_CORACAO + '<h2>Este álbum guarda</h2>' +
    '<p class="numero">' + total + '</p>' +
    '<p>' + (total === 1 ? "momento" : "momentos") + ' só nossos</p>' +
    (CONFIG.dataInicio
      ? '<p class="periodo">desde ' + proteger(formatarData(CONFIG.dataInicio)) + '</p>' : '') +
    (total > 1 && primeira && ultima
      ? '<p class="periodo">de ' + proteger(formatarData(primeira)) + '<br>até ' + proteger(formatarData(ultima)) + '</p>' : '');
}

// Uma página para cada item da sua lista
function htmlFoto(item) {
  return (item.foto
    ? '<div class="moldura"><div class="recorte"><img src="' + atributo(item.foto) + '" alt="Foto em ' + atributo(item.local) + '" decoding="async"></div></div>'
    : '') +
    '<div>' +
    (item.data ? '<span class="data">' + proteger(formatarData(item.data)) + '</span>' : '') +
    '<h2 class="local">' + proteger(item.local) + '</h2>' +
    (item.mini ? '<p class="mini-local">' + ICONE_PINO + proteger(item.mini) + '</p>' : '') +
    '</div>' +
    (item.texto
      ? '<div class="floreio">' + ICONE_CORACAO.replace('class="coracao"', 'class="mini-coracao"') + '</div>' +
      '<p class="texto">' + comQuebras(item.texto) + '</p>'
      : '');
}

function htmlFim() {
  return ICONE_CORACAO + '<p class="frase" style="margin:0">' + comQuebras(CONFIG.mensagemFinal) + '</p>';
}


/* ---------- MONTAR O LIVRO (criação automática das páginas) ---------- */
function montar() {
  // Lista de páginas: capa, dedicatória, UMA POR ITEM DA SUA LISTA e contracapa
  const paginas = [
    { tipo: "capa", html: htmlCapa() },
    { tipo: "dedicatoria", html: htmlDedicatoria() }
  ];
  lembrancas.forEach((item, i) => paginas.push({ tipo: "foto", html: htmlFoto(item), num: i + 1 }));

  // As páginas vêm em pares (frente e verso da folha). Se sobrar uma, entra uma folha em branco.
  if ((paginas.length + 1) % 2 !== 0) paginas.push({ tipo: "vazia", html: "" });
  paginas.push({ tipo: "fim", html: htmlFim() });

  let folhas = "";
  for (let i = 0; i < paginas.length; i += 2) folhas += htmlFolha(paginas[i], paginas[i + 1]);
  livro.innerHTML = folhas;

  // Se alguma foto não for encontrada, mostra um aviso no lugar dela
  livro.querySelectorAll(".recorte img").forEach((imagem) => {
    imagem.onerror = () => fotoNaoEncontrada(imagem);
    if (imagem.complete && imagem.naturalWidth === 0) fotoNaoEncontrada(imagem);
  });

  aplicarEstado();
}

function fotoNaoEncontrada(imagem) {
  const caminho = imagem.getAttribute("src");
  console.warn("Álbum: não encontrei a foto '" + caminho + "'. Confira o nome e se ela está na pasta certa.");
  const aviso = document.createElement("div");
  aviso.className = "foto-erro";
  aviso.innerHTML = "Não encontrei a foto:<br><b></b>";
  aviso.querySelector("b").textContent = caminho;
  imagem.replaceWith(aviso);
}

function htmlFolha(frente, verso) {
  return '<div class="folha">' + htmlFace(frente, "frente") + (verso ? htmlFace(verso, "verso") : "") + '</div>';
}

// Um lado da folha: conteúdo + número da página + faixa de brilho usada ao virar
function htmlFace(pagina, lado) {
  return '<div class="face ' + lado + ' p-' + pagina.tipo + '">' + pagina.html +
    (pagina.num ? '<span class="num">' + pagina.num + '</span>' : '') +
    '<i class="brilho"></i></div>';
}


/* ---------- VIRAR AS PÁGINAS ---------- */
function maximoAtual() { return livro.children.length; }

// Põe cada folha no lado certo (virada ou não) e atualiza botões e indicador
function aplicarEstado() {
  const folhas = livro.children;
  const n = folhas.length;
  atual = Math.max(0, Math.min(atual, maximoAtual()));

  for (let i = 0; i < n; i++) {
    const virada = i < atual;
    const mudou = folhas[i].classList.contains("virada") !== virada;
    folhas[i].classList.toggle("virada", virada);
    folhas[i].style.zIndex = virada ? i + 1 : n - i; // viradas à esquerda, as outras à direita

    if (mudou) { // a folha que está virando ganha o efeito de curva por 1,6 segundo
      folhas[i].classList.add("girando");
      setTimeout((folha) => folha.classList.remove("girando"), 1700, folhas[i]);
    }
  }

  // Espessura das pilhas de folhas nas laterais
  const progresso = maximoAtual() > 0 ? atual / maximoAtual() : 0;
  livro.style.setProperty("--pe", (8 + 16 * progresso).toFixed(1) + "px");
  livro.style.setProperty("--pd", (8 + 16 * (1 - progresso)).toFixed(1) + "px");

  livro.dataset.pos = atual === 0 ? "inicio" : atual === n ? "fim" : "meio";
  $("palco").dataset.pos = livro.dataset.pos; // a fita marcadora usa isso para aparecer/sumir
  $("anterior").disabled = atual === 0;
  $("proximo").disabled = atual === maximoAtual();

  // Texto do alto da tela: usa os MESMOS números impressos nas páginas (1, 2, 3...)
  const esq = 2 * atual - 2, dir = 2 * atual - 1, total = lembrancas.length;
  const existe = (x) => x >= 1 && x <= total;
  $("indicador").textContent =
    atual === 0 ? "Capa" :
      atual === n ? "Contracapa" :
        existe(esq) && existe(dir) ? "Páginas " + esq + " e " + dir :
          existe(dir) ? "Página " + dir :
            existe(esq) ? "Página " + esq : "";
}

function virar(direcao) {
  atual += direcao;
  aplicarEstado();
  moverCamera();
  agendar();
}

function irParaPagina(p) { // p = número da página (0 = capa)
  atual = Math.ceil(p / 2);
  aplicarEstado();
  moverCamera();
  agendar();
}

// Executa uma ação sem a animação de virar
function semAnimacao(acao) {
  livro.classList.add("sem-animacao");
  acao();
  void livro.offsetWidth; // força o navegador a aplicar a mudança agora
  livro.classList.remove("sem-animacao");
}

$("anterior").onclick = () => virar(-1);
$("proximo").onclick = () => virar(1);

document.addEventListener("keydown", (e) => { // setas do teclado e barra de espaço
  if (e.key === "ArrowRight") virar(1);
  if (e.key === "ArrowLeft") virar(-1);
  if (e.key === " ") { e.preventDefault(); alternarTocar(); }
  if (e.key === "Escape") fecharCreditos();
});

let toqueInicial = null; // arrastar o dedo no celular
$("palco").addEventListener("touchstart", (e) => { toqueInicial = e.touches[0].clientX; }, { passive: true });
$("palco").addEventListener("touchend", (e) => {
  if (toqueInicial === null) return;
  const diferenca = e.changedTouches[0].clientX - toqueInicial;
  if (Math.abs(diferenca) > 50) virar(diferenca < 0 ? 1 : -1);
  toqueInicial = null;
}, { passive: true });

livro.onclick = (evento) => { // botão "Abrir álbum" da capa
  const botao = evento.target.closest("button");
  if (botao && botao.dataset.acao === "abrir") virar(1);
};


/* ---------- O "FILME": ABERTURA, CÂMERA E PASSAGEM AUTOMÁTICA ---------- */

// Câmera: a cada página, alterna entre se aproximar e se afastar um pouquinho
function moverCamera() {
  const camera = $("camera");
  camera.classList.remove("revelar", "zoom-a", "zoom-b");
  void camera.offsetWidth;
  faseCamera = 1 - faseCamera;
  camera.classList.add(faseCamera ? "zoom-a" : "zoom-b");
}

// Quanto tempo ficar em cada página (páginas com texto grande ficam mais tempo)
function duracaoDaVista() {
  if (atual === 0) return 2500;
  if (atual >= maximoAtual()) return 5000;
  let maior = 0;
  [2 * atual - 1, 2 * atual].forEach((p) => {
    const item = lembrancas[p - 2]; // as lembranças começam na página 2
    if (item) maior = Math.max(maior, item.texto.length);
  });
  return CONFIG.tempoPorPagina + Math.min(maior * 35, 5000);
}

// Programa a próxima virada de página
function agendar() {
  clearTimeout(temporizador);
  if (!tocando) return;
  temporizador = setTimeout(() => {
    if (atual >= maximoAtual()) { pausar(); abrirCreditos(); return; } // acabou: créditos
    virar(1);
  }, duracaoDaVista());
}

function tocar() { tocando = true; $("tocar").textContent = "❚❚"; agendar(); }
function pausar() { tocando = false; clearTimeout(temporizador); $("tocar").textContent = "▶"; }
function alternarTocar() { if (tocando) pausar(); else tocar(); }
$("tocar").onclick = alternarTocar;

// Espera um tempo, mas pode ser interrompida pelo botão "Pular"
function esperar(ms) {
  return new Promise((resolve) => {
    const relogio = setTimeout(resolve, ms);
    pularEspera = () => { clearTimeout(relogio); resolve(); };
  });
}
$("pular").onclick = () => { if (pularEspera) pularEspera(); };

// Roda o filme: abertura -> câmera revela o livro aberto -> páginas passam sozinhas
async function iniciarFilme(comAbertura) {
  const id = ++filmeId;
  pausar();
  fecharCreditos();
  semAnimacao(() => { atual = 1; aplicarEstado(); }); // o livro já começa ABERTO, na primeira página
  document.body.classList.add("cinema");

  const intro = $("intro");
  if (comAbertura && CONFIG.abertura) {
    intro.classList.remove("ativo");
    void intro.offsetWidth;          // reinicia as animações de texto
    intro.classList.add("ativo");
    await esperar(7000);
    if (id !== filmeId) return;
  }

  // Some a tela escura e a câmera "revela" o livro aberto
  intro.classList.remove("ativo", "pronto");
  const camera = $("camera");
  camera.classList.remove("zoom-a", "zoom-b");
  void camera.offsetWidth;
  camera.classList.add("revelar");
  faseCamera = 0;
  await dormir(2800);
  if (id !== filmeId) return;

  moverCamera();
  if (CONFIG.tocarSozinho) tocar();
}

$("reiniciar").onclick = () => iniciarFilme(true);


/* ---------- CRÉDITOS FINAIS ---------- */
function abrirCreditos() {
  const linhas = lembrancas.map((item) =>
    '<p>' + (item.data ? '<span>' + proteger(formatarData(item.data, true)) + '</span>' : '') + proteger(item.local) +
    (item.mini ? ' · ' + proteger(item.mini) : '') + '</p>').join("");

  const rolagem = $("rolagem");
  rolagem.innerHTML =
    '<h3>' + proteger(CONFIG.titulo) + '</h3>' +
    '<p class="peq">' + proteger(CONFIG.subtituloCreditos) + '</p>' +
    (linhas ? '<h4>Lugares</h4>' + linhas : '') +
    '<p class="peq" style="margin-top:3em">' + proteger(CONFIG.mensagemCreditos) + '</p>';

  $("creditos-fim").classList.remove("visivel");
  $("creditos").classList.add("ativo");

  rolagem.style.animation = "none";
  void rolagem.offsetWidth;
  rolagem.style.animation = "rolar " + (14 + lembrancas.length * 2.2) + "s linear forwards";
  rolagem.onanimationend = () => $("creditos-fim").classList.add("visivel");
}

function fecharCreditos() {
  $("creditos").classList.remove("ativo");
  $("creditos-fim").classList.remove("visivel");
}

$("rever").onclick = () => iniciarFilme(true);
$("folhear").onclick = () => { fecharCreditos(); pausar(); irParaPagina(2); };


/* ---------- AJUSTES PARA CELULAR ---------- */
// Mede a altura real da tela (no celular a barra do navegador aparece e some)
function ajustarAltura() {
  document.documentElement.style.setProperty("--alt", window.innerHeight + "px");
}
ajustarAltura();
window.addEventListener("resize", ajustarAltura);
window.addEventListener("orientationchange", () => setTimeout(ajustarAltura, 300));

// Segurança: se algo travar, a tela escura da abertura nunca fica presa
function liberarTela() { $("intro").classList.remove("pronto", "ativo"); }
window.addEventListener("error", liberarTela);
setTimeout(() => { if (filmeId === 0) liberarTela(); }, 6000);


/* ---------- INÍCIO: O QUE ACONTECE AO ABRIR A PÁGINA ---------- */
document.title = CONFIG.titulo;
$("intro-titulo").textContent = CONFIG.titulo;
document.querySelector(".intro .l1").textContent = CONFIG.introAbertura;
document.querySelector(".intro .l3").textContent = CONFIG.frase;

lembrancas = prepararLembrancas();
montar();
iniciarFilme(true); // começa o filme assim que a página abre
