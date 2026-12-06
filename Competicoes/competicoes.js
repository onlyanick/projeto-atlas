const ORDEM_ANOS = [
  "1EF",
  "2EF",
  "3EF",
  "4EF",
  "5EF",
  "6EF",
  "7EF",
  "8EF",
  "9EF",
  "1EM",
  "2EM",
  "3EM",
];

const anos = (de, ate = "3EM") =>
  ORDEM_ANOS.slice(ORDEM_ANOS.indexOf(de), ORDEM_ANOS.indexOf(ate) + 1);

const competitions = [
  {
    id: "obmep",
    name: "Olimpíada Brasileira de Matemática das Escolas Públicas",
    tags: ["Matemática", "6° EF+"],
    anos: anos("6EF"),
    disclaimers: ["Inscrição pela escola"],
    description:
      "Principal olimpíada de matemática do Brasil, porta de entrada para matemática olímpica.",
    site: "https://www.obmep.org.br/",
  },
  {
    id: "obm",
    name: "Olimpíada Brasileira de Matemática",
    tags: ["Matemática", "6° EF+"],
    anos: anos("6EF"),
    disclaimers: ["Classificação necessária"],
    description:
      "A mais prestigiada olimpíada de matemática do Brasil e caminho para olimpíadas internacionais.",
    site: "https://www.obm.org.br/",
  },
  {
    id: "obf",
    name: "Olimpíada Brasileira de Física",
    tags: ["Física", "6° EF+"],
    anos: anos("6EF"),
    description:
      "Olimpíada nacional de física que incentiva o estudo da disciplina e prepara estudantes para desafios científicos.",
    site: "https://www.sbfisica.org.br/v1/olimpiada/",
  },
  {
    id: "tfm",
    name: "Torneio de Física para Meninas",
    tags: ["Física", "EM"],
    anos: anos("1EM"),
    description:
      "Olimpíada de física que busca combater a desigualdade de gênero e incentivar o interesse de alunas por essa área do conhecimento.",
    site: "https://tfcbr.inf.ufsm.br/olimpiadas/fisica",
  },
  {
    id: "obfep",
    name: "Olimpíada Brasileira de Física das Escolas Públicas",
    tags: ["Física", "9° EF+"],
    anos: anos("9EF"),
    disclaimers: ["Inscrição pela escola"],
    description:
      "Olimpíada física destinada a alunos da rede pública que busca incentivar o interesse pela física e descobrir talentos.",
    site: "https://www1.fisica.org.br/~obfep/",
  },
  {
    id: "tbf",
    name: "Torneio Brasileiro de Física",
    tags: ["Física", "7° EF+"],
    anos: anos("7EF"),
    disclaimers: ["Classificação necessária"],
    description:
      "Competição que seleciona as equipes brasileiras que representarão o país em olimpíadas internacionais de física.",
    site: "https://www1.fisica.org.br/~obfep/",
  },
  {
    id: "obq",
    name: "Olimpíada Brasileira de Química",
    tags: ["Química", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Competição nacional de química para estudantes do ensino médio.",
    site: "https://obquimica.org/",
  },
  {
    id: "obqjr",
    name: "Olimpíada Brasileira de Química Júnior",
    tags: ["Química", "EF II"],
    anos: anos("6EF", "9EF"),
    disclaimers: ["Inscrição pela escola"],
    description:
      "Competição nacional de química para estudantes do ensino fundamental.",
    site: "https://obqjr.obquimica.org/",
  },
  {
    id: "quimeninas",
    name: "Quimeninas",
    tags: ["Química", "9° EF+"],
    anos: anos("9EF"),
    description:
      "Olimpíada nacional feminina de química que incentiva a participação de meninas nas ciências e na OBQ.",
    site: "https://obquimica.org/olimpiada/olimpiada-quimeninas",
  },
  {
    id: "onhb",
    name: "Olimpíada Nacional em História do Brasil",
    tags: ["Ciências humanas e sociais", "Em equipe", "7° EF+"],
    anos: anos("7EF"),
    description:
      "Olimpíada nacional de história organizada pela Unicamp, realizada em grupo.",
    site: "https://www.olimpiadadehistoria.com.br/",
  },
  {
    id: "omu",
    name: "Olimpíada de Matemática da Unicamp",
    tags: ["Matemática", "Em equipe", "8° EF+"],
    anos: anos("8EF"),
    description:
      "Olimpíada de matemática organizada pela Unicamp e realizada em grupo.",
    site: "https://www.olimpiada.ime.unicamp.br/",
  },
  {
    id: "obb",
    name: "Olimpíada Brasileira de Biologia",
    tags: ["Biologia", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Inscrição pela escola"],
    description:
      "Competição nacional de biologia para estudantes do ensino médio.",
    site: "https://olimpiadasdebiologia.butantan.gov.br/",
  },
  {
    id: "jacob-palis",
    name: "Competição Jacob Palis Júnior de Matemática",
    tags: ["Matemática", "6° EF+"],
    anos: anos("6EF"),
    disclaimers: ["Inscrição pela escola"],
    description:
      "Olimpíada de matemática classificatória para a OBM e para o Torneio Meninas na Matemática.",
    site: "https://www.obm.org.br/competicao-jacob-palis-junior-de-matematica/",
  },
  {
    id: "tm2",
    name: "Torneio Meninas na Matemática",
    tags: ["Matemática", "6° EF+"],
    anos: anos("6EF"),
    disclaimers: ["Classificação necessária"],
    description:
      "Competição voltada para meninas, incentivando a participação em olimpíadas científicas e no meio acadêmico.",
    site: "https://www.tm2.org.br/",
  },
  {
    id: "oba",
    name: "Olimpíada Brasileira de Astronomia e Astronáutica",
    tags: ["Astronomia", "1° EF+"],
    anos: anos("1EF"),
    disclaimers: ["Inscrição pela escola"],
    description:
      "Competição nacional de astronomia e astronáutica para alunos do ensino fundamental e médio.",
    site: "http://www.oba.org.br/",
  },
  {
    id: "obc",
    name: "Olimpíada Brasileira de Cidadania",
    tags: ["Ciências humanas e sociais", "Em equipe", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Inscrição pela escola"],
    description:
      "A Olimpíada com o objetivo de promover o engajamento de estudantes do Ensino Médio com temas fundamentais da vida em democracia.",
    site: "https://olimpiadacidadania.com.br/",
  },
  {
    id: "obecon",
    name: "Olimpíada Brasileira de Economia",
    tags: ["Economia", "Ciências humanas e sociais", "9° EF+"],
    anos: anos("9EF"),
    description:
      "Competição nacional de economia que estimula conhecimentos em macroeconomia, finanças, atualidades e pensamento analítico.",
    site: "https://www.obecon.org/",
  },
  {
    id: "obl",
    name: "Olimpíada Brasileira de Linguística",
    tags: ["Linguística", "Linguagens", "Aberta"],
    description:
      "Competição nacional voltada para raciocínio linguístico, análise de padrões e resolução de problemas envolvendo idiomas.",
    site: "https://obling.org/",
  },
  {
    id: "obg",
    name: "Olimpíada Brasileira de Geografia",
    tags: ["Geografia", "Ciências humanas e sociais", "Em equipe", "9° EF+"],
    anos: anos("9EF"),
    disclaimers: ["Inscrição pela escola"],
    description:
      "Olimpíada educacional que estimula o conhecimento em Geografia, atualidades e análise crítica entre estudantes brasileiros.",
    site: "https://obgeografia.com.br/",
  },
  {
    id: "cf-obi",
    name: "Competição Feminina da Olimpíada Brasileira de Informática",
    tags: ["Informática", "Tecnologia", "EF", "EM"],
    anos: anos("1EF"),
    disclaimers: ["Inscrição pela escola"],
    description:
      "Competição que visa incentivar a participação feminina na Olimpíada Brasileira de Informática.",
    site: "https://olimpiada.ic.unicamp.br/info/competicao_feminina/",
  },
  {
    id: "obi",
    name: "Olimpíada Brasileira de Informática",
    tags: ["Informática", "Tecnologia", "4° EF+"],
    anos: anos("4EF"),
    disclaimers: ["Inscrição pela escola"],
    description:
      "A principal olimpíada de informática do Brasil, com o objetivo se despertar o interesse dos estudantes por computação.",
    site: "https://olimpiada.ic.unicamp.br/",
  },
  {
    id: "obt",
    name: "Olimpíada Brasileira de Tecnologia",
    tags: ["Tecnologia", "Em equipe", "8° EF+"],
    anos: anos("8EF"),
    disclaimers: ["Inscrição pela escola"],
    description:
      "Competição com parceria com o MIT e o ITA em que os participantes devem criar um protótipo de um aplicativo com a solução para um problema social.",
    site: "https://portal.olimpiadas.org.br/code/obt",
  },
  {
    id: "onia",
    name: "Olimpíada Nacional de Inteligência Artificial",
    tags: ["IA", "Tecnologia", "6° EF+"],
    anos: anos("6EF"),
    description:
      "Olimpíada com o objetivo de promover o letramento digital e difundir o conhecimento em Inteligência Artificial no Brasil.",
    site: "https://www.oniabrasil.com.br/",
  },
  {
    id: "imo",
    name: "International Mathematical Olympiad",
    tags: ["Matemática", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "A mais tradicional e prestigiada olimpíada internacional de matemática para estudantes do ensino médio, reunindo jovens talentos de dezenas de países.",
    site: "https://www.imo-official.org/",
  },
  {
    id: "ipho",
    name: "International Physics Olympiad",
    tags: ["Física", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada internacional de física para estudantes do ensino médio.",
    site: "https://www.ipho-new.org/",
  },
  {
    id: "ioaa",
    name: "International Olympiad on Astronomy and Astrophysics",
    tags: ["Astronomia", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description: "Olimpíada internacional de astronomia e astrofísica.",
    site: "https://site.oba.org.br/ioaa",
  },
  {
    id: "ieo",
    name: "International Economics Olympiad",
    tags: ["Economia", "Ciências humanas e sociais", "Internacional", "EM"],
    anos: anos("9EF"),
    disclaimers: ["Classificação necessária"],
    description: "Olimpíada internacional de economia, finanças e negócios.",
    site: "https://ieo-official.org/",
  },
  {
    id: "icho",
    name: "International Chemistry Olympiad",
    tags: ["Química", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Uma das principais competições internacionais de química, reunindo estudantes do ensino médio de diversos países.",
    site: "https://www.ichosc.org/",
  },
  {
    id: "ibo",
    name: "International Biology Olympiad",
    tags: ["Biologia", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada internacional de biologia que reúne estudantes com alto desempenho em conhecimentos teóricos e práticos da disciplina.",
    site: "https://www.ibo-info.org/en",
  },
  {
    id: "iol",
    name: "International Linguistics Olympiad",
    tags: ["Linguística", "Linguagens", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada internacional de linguística que desafia estudantes a resolver problemas envolvendo padrões, estruturas e sistemas de diferentes línguas.",
    site: "https://ioling.org/",
  },
  {
    id: "igeo",
    name: "International Geography Olympiad",
    tags: ["Geografia", "Ciências humanas e sociais", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada internacional de geografia que reúne estudantes de diversos países em desafios de conhecimentos geográficos, cartografia e análise espacial.",
    site: "https://geoolympiad.org/",
  },
  {
    id: "ioi",
    name: "International Olympiad in Informatics",
    tags: ["Informática", "Tecnologia", "Programação", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Uma das mais importantes competições internacionais de programação, na qual estudantes resolvem problemas computacionais utilizando algoritmos e estruturas de dados.",
    site: "https://ioinformatics.org/",
  },
  {
    id: "ioai",
    name: "International Olympiad in Artificial Intelligence",
    tags: ["IA", "Tecnologia", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada internacional de inteligência artificial para estudantes do ensino médio.",
    site: "https://www.ipho-new.org/",
  },
  {
    id: "oibf",
    name: "Olimpíada Ibero-Americana de Física",
    tags: ["Física", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada de física para estudantes do ensino médio dos países ibero-americanos, com provas teórica e experimental.",
    site: "https://www.oibf.org/",
  },
  {
    id: "olaa",
    name: "Olimpíada Latino-Americana de Astronomia e Astronáutica",
    tags: ["Astronomia", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada latino-americana com provas teóricas, observacionais e de lançamento de foguetes, individuais e em grupo.",
    site: "https://sistema.oba.org.br/sisglob/sisglob_arquivos/OLAA/I%20olaa/reglamento.pdf",
  },
  {
    id: "oim",
    name: "Olimpíada Ibero-Americana de Matemática",
    tags: ["Matemática", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada de matemática para estudantes pré-universitários dos países ibero-americanos, com seis problemas em dois dias de prova.",
    site: "https://www.oma.org.ar/",
  },
  {
    id: "conesul",
    name: "Olimpíada de Matemática do Cone Sul",
    tags: ["Matemática", "Internacional", "EF II", "EM"],
    anos: anos("9EF", "2EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Competição de matemática para estudantes de até 16 anos de oito países do sul da América do Sul.",
    site: "https://www.obm.org.br/como-se-preparar/provas-e-gabaritos/",
  },
  {
    id: "omcplp",
    name: "Olimpíada de Matemática da Comunidade dos Países de Língua Portuguesa",
    tags: ["Matemática", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada de matemática que reúne estudantes de oito países lusófonos e aproxima os países da comunidade.",
    site: "https://www.fc.up.pt/olimpcplp2017/regulamento.pdf",
  },
  {
    id: "oiab",
    name: "Olimpíada Ibero-Americana de Biologia",
    tags: ["Biologia", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada de biologia para estudantes do ensino médio dos países ibero-americanos, com provas teóricas e experimentais.",
    site: "https://oiab-brasil2026.butantan.gov.br/",
  },
  {
    id: "oii",
    name: "Olimpíada Ibero-Americana de Informática",
    tags: ["Informática", "Tecnologia", "Programação", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Competição online de programação em que estudantes resolvem problemas algorítmicos em uma única rodada.",
    site: "https://www.iberoinformatica.org/",
  },
  {
    id: "oiaq",
    name: "Olimpíada Ibero-Americana de Química",
    tags: ["Química", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada de química para estudantes pré-universitários dos países ibero-americanos, com provas teórica e experimental.",
    site: "http://olimpiada.pucp.edu.pe/iberoamericana-quimica-2017/sobre-el-evento/reglamento/",
  },{
    id: "pagmo",
    name: "Olimpíada Pan-Americana de Matemática para Garotas",
    tags: ["Matemática", "Internacional", "EF II", "EM"],
    anos: anos("8EF", "2EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada de matemática exclusiva para meninas das Américas, com prova de demonstração em dois dias.",
    site: "https://pagmo.mat.uc.cl/",
  },
  {
    id: "egmo",
    name: "European Girls' Mathematical Olympiad",
    tags: ["Matemática", "Internacional", "EF II", "EM"],
    anos: anos("9EF", "3EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada de matemática exclusiva para meninas, no formato da IMO, com equipes convidadas de outros continentes.",
    site: "https://www.egmo.org/",
  },
  {
    id: "egoi",
    name: "European Girls' Olympiad in Informatics",
    tags: ["Informática", "Tecnologia", "Programação", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Competição de programação e algoritmos exclusiva para meninas, no estilo da IOI.",
    site: "https://egoi.org/",
  },
  {
    id: "imcho",
    name: "Olimpíada Internacional de Química Mendeleev",
    tags: ["Química", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Uma das mais antigas olimpíadas de química do mundo, com duas rodadas teóricas e uma experimental.",
    site: "https://mendeleevolympiad.org/eng",
  },
  {
    id: "om",
    name: "Olimpíada de Maio",
    tags: ["Matemática", "Internacional", "EF II", "EM"],
    anos: anos("6EF", "1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada ibero-americana de matemática por correspondência, com dois níveis para estudantes de até 13 e de até 15 anos.",
    site: "https://www.oma.org.ar/",
  },
  {
    id: "apmo",
    name: "Asian Pacific Mathematics Olympiad",
    tags: ["Matemática", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada de matemática dos países da orla do Pacífico, com cinco problemas em quatro horas, aplicada em cada país.",
    site: "https://apmo-official.org/",
  },
  {
    id: "nbpho",
    name: "Nordic-Baltic Physics Olympiad",
    tags: ["Física", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada de física realizada em Tallinn, na Estônia, com provas teórica e experimental e participação de equipes convidadas.",
    site: "https://nbpho.ee/",
  },
  {
    id: "rmm",
    name: "Romanian Masters of Mathematics",
    tags: ["Matemática", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Competição por convite realizada em Bucareste que reúne algumas das equipes mais fortes da IMO.",
    site: "https://rmms.lbi.ro/",
  },
  {
    id: "eupho",
    name: "European Physics Olympiad",
    tags: ["Física", "Internacional", "EM"],
    anos: anos("1EM"),
    disclaimers: ["Classificação necessária"],
    description:
      "Olimpíada de física inspirada na IPhO, com problemas teóricos e experimentais curtos e equipes convidadas de outros continentes.",
    site: "https://www.gu.se/en/event/european-physics-olympiad-2026",
  },
];

const container = document.getElementById("cards-container");

// Remove acentos, deixa minúsculo e troca espaços por hífen: "Ciências humanas" -> "ciencias-humanas"
const slug = (texto) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");

// Avisos que impedem a inscrição direta pelo próprio aluno
const AVISOS_SEM_INSCRICAO_DIRETA = [
  "inscricao-pela-escola",
  "classificacao-necessaria",
];

const temInscricaoDireta = (c) =>
  !(c.disclaimers ?? []).some((d) =>
    AVISOS_SEM_INSCRICAO_DIRETA.includes(slug(d)),
  );

function cardHTML({ id, name, tags, disclaimers, description }) {
  return `<article class="card"><a href="Competicoes/${id}.html">
    <img src="0Imagens/${id}-logo.png" alt="">
    <h3>${name}</h3>
    ${tags.map((tag) => `<p class="summary">${tag}</p>`).join(" ")}
    ${(disclaimers ?? []).map((disclaimer) => `<p class="disclaimer">${disclaimer}</p>`).join(" ")}
    <p>${description}</p></a>
    </article>`;
}

if (container) {
  const dropAssunto = document.getElementById("assunto");
  const dropAno = document.getElementById("ano");
  const chkDireta = document.getElementById("inscricao-direta");
  const resultado = document.getElementById("resultado");

  const dropdowns = [
    { el: dropAssunto, vazio: "Todos os assuntos", plural: "assuntos" },
    { el: dropAno, vazio: "Todos os anos", plural: "anos" },
  ];

  const selecionados = (el) =>
    [...el.querySelectorAll("input:checked")].map((i) => i.value);

  // Texto do botão: "Todos...", o nome da opção, ou "N ... selecionados"
  function atualizarResumo({ el, vazio, plural }) {
    const marcados = [...el.querySelectorAll("input:checked")];
    el.querySelector("summary").textContent =
      marcados.length === 0
        ? vazio
        : marcados.length === 1
          ? marcados[0].parentElement.textContent.trim()
          : `${marcados.length} ${plural} selecionados`;
  }

  function renderCards() {
    const assuntosSel = selecionados(dropAssunto);
    const anosSel = selecionados(dropAno);
    const soDireta = chkDireta.checked;

    // Dentro de cada filtro vale "qualquer um dos selecionados" (OU);
    // entre filtros diferentes todos precisam ser atendidos (E).
    const filtradas = competitions.filter((c) => {
      if (
        assuntosSel.length &&
        !c.tags.some((tag) => assuntosSel.includes(slug(tag)))
      )
        return false;
      // sem "anos" = aberta a qualquer ano
      if (anosSel.length && c.anos && !c.anos.some((a) => anosSel.includes(a)))
        return false;
      if (soDireta && !temInscricaoDireta(c)) return false;
      return true;
    });

    container.innerHTML = filtradas.map(cardHTML).join("");

    resultado.textContent =
      filtradas.length === 0
        ? "Nenhuma competição encontrada. Tente mudar ou remover algum filtro."
        : `${filtradas.length} ${filtradas.length === 1 ? "competição encontrada" : "competições encontradas"}`;
  }

  dropdowns.forEach((d) => {
    d.el.addEventListener("change", () => {
      atualizarResumo(d);
      renderCards();
    });
    // abrir um dropdown fecha o outro
    d.el.addEventListener("toggle", () => {
      if (d.el.open)
        dropdowns.forEach((o) => o.el !== d.el && (o.el.open = false));
    });
  });

  // clicar fora ou apertar Esc fecha os dropdowns
  document.addEventListener("click", (e) => {
    dropdowns.forEach(({ el }) => {
      if (!el.contains(e.target)) el.open = false;
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    dropdowns.forEach(({ el }) => {
      if (el.open) {
        el.open = false;
        el.querySelector("summary").focus();
      }
    });
  });

  chkDireta.addEventListener("change", renderCards);

  dropdowns.forEach(atualizarResumo);
  renderCards();
}

const banner = document.getElementById("banner");
const tab = window.location.pathname
  .split("/")
  .pop()
  .split("#")[0]
  .replace(".html", "");
const obj = competitions.find((o) => o.id === tab);
const subject = obj.tags[0]
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .trim();

function insertTemplate(template) {
  if (document.getElementById(template)) {
    return fetch(`/Templates/${template}.html`).then((response) =>
      response
        .text()
        .then((data) => (document.getElementById(template).innerHTML = data)),
    );
  } else return;
}

if (banner && obj) {
  document.title = `${obj.name} - Projeto Atlas`;
  banner.innerHTML += `<div class="innerBanner">
    <div class="bannerInfo">
      <h2>${obj.name}</h2>
      ${obj.tags.map((tag) => `<p class="bannerTag">${tag}</p>`).join(" ")}
      <a href="${obj.site}" target="_blank">Acesse o site</a>
      <p>${obj.description}</p>
    </div>
    <img src="../0Imagens/${obj.id}-logo.png" alt="">
  </div>`;

  if (document.getElementById(`mapa-${subject}`)) {
    insertTemplate(`mapa-${subject}`).then(() => {
      const cardMapa = document.querySelector(`[data-comp="${obj.id}"]`);
      cardMapa.ariaCurrent = "page";
    });
  }
}

let tabSct = document.getElementById(window.location.hash.replace("#", ""));
let sctLink = document.getElementById(
  window.location.hash.replace("#", "") + "Link",
);

function switchTab() {
  if (!tabSct) {
    tabSct = document.getElementById("sct1");
    sctLink = document.getElementById("sct1Link");
    tabSct.classList.toggle("openSct");
    sctLink.classList.toggle("openLink");
  } else {
    tabSct.classList.remove("openSct");
    tabSct = document.getElementById(window.location.hash.replace("#", ""));
    tabSct.classList.toggle("openSct");
    sctLink.classList.remove("openLink");
    sctLink = document.getElementById(
      window.location.hash.replace("#", "") + "Link",
    );
    sctLink.classList.toggle("openLink");
  }
}

window.addEventListener("hashchange", switchTab);

window.addEventListener("load", switchTab);
