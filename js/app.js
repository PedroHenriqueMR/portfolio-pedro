
// ======================================
// CONFIGURAÇÕES DE IDIOMA
// ======================================

const botaoIdioma = document.getElementById("language-toggle");

let idiomaAtual = "pt";

const traducoes = {
    pt: {
        menu: ["Início", "Sobre mim", "Projetos", "Formação", "Tecnologias", "Contato"],
        inicioEtiqueta: "ESTUDANTE DE SISTEMAS DE INFORMAÇÃO",
        inicioTitulo: "Olá, eu sou",
        inicioNome: "Pedro Henrique.",
        inicioSubtitulo: "Construindo minha carreira em Tecnologia da Informação.",
        inicioDescricao: "Profissional em transição de carreira para TI, unindo minha experiência profissional em Suprimentos com novos conhecimentos em programação, tecnologia e desenvolvimento de projetos.",
        projetosBotao: "Conheça meus projetos",
        contatoBotao: "Entre em contato",
        curriculoBotao: "Baixar currículo PDF",
        aprendizado: "Aprendizado contínuo",
        aprendizadoDescricao: "Desenvolvendo conhecimentos e criando projetos para evoluir na área de tecnologia.",
        sobre: "Sobre mim",
        idade: "Idade",
        localizacao: "Localização",
        experiencia: "Experiência profissional",
        idiomas: "Idiomas",
        projetos: "Projetos",
        projetosDescricao: "Conheça alguns dos projetos que desenvolvi durante minha jornada de aprendizado.",
        acessarProjeto: "Acessar projeto",
        codigoFonte: "Ver código-fonte",
        publicado: "Publicado",
        formacao: "Formação acadêmica",
        modalidade: "Modalidade",
        concluido: "Concluído",
        andamento: "Em andamento",
        tecnologias: "Tecnologias",
        tecnologiasDescricao: "Conheça as tecnologias e ferramentas que utilizo e estou desenvolvendo durante minha jornada na área de TI.",
        programacao: "Programação",
        programacaoDescricao: "Linguagens de programação que estou estudando e aplicando em projetos.",
        bancoDados: "Banco de Dados",
        bancoDadosDescricao: "Tecnologias para armazenamento e gerenciamento de dados.",
        ferramentas: "Ferramentas e Desenvolvimento",
        ferramentasDescricao: "Ferramentas que utilizo para desenvolver, versionar e integrar projetos.",
        produtividade: "Produtividade e IA",
        produtividadeDescricao: "Ferramentas que apoiam meu aprendizado e aumentam minha produtividade.",
        contato: "Contato",
        contatoDescricao: "Tem alguma oportunidade ou projeto em mente? Entre em contato comigo.",
        vamosConversar: "Vamos conversar!",
        meuLinkedin: "Meu LinkedIn",
        meuGithub: "Meu GitHub",
        enviarEmail: "Enviar e-mail",
        nome: "Nome",
        email: "E-mail",
        assunto: "Assunto",
        mensagem: "Mensagem",
        placeholderNome: "Digite seu nome",
        placeholderEmail: "Digite seu e-mail",
        placeholderAssunto: "Assunto da mensagem",
        placeholderMensagem: "Escreva sua mensagem",
        enviar: "Enviar mensagem",
        rodape: "Pedro Henrique Martins Ribeiro. Todos os direitos reservados."
    },

    en: {
        menu: ["Home", "About me", "Projects", "Education", "Technologies", "Contact"],
        inicioEtiqueta: "INFORMATION SYSTEMS STUDENT",
        inicioTitulo: "Hello, I'm",
        inicioNome: "Pedro Henrique.",
        inicioSubtitulo: "Building my career in Information Technology.",
        inicioDescricao: "Professional transitioning into IT, combining my professional experience in Supply Chain and Procurement with new knowledge in programming, technology and project development.",
        projetosBotao: "Explore my projects",
        contatoBotao: "Get in touch",
        curriculoBotao: "Download resume PDF",
        aprendizado: "Continuous learning",
        aprendizadoDescricao: "Developing new skills and creating projects to grow in the technology field.",
        sobre: "About me",
        idade: "Age",
        localizacao: "Location",
        experiencia: "Professional experience",
        idiomas: "Languages",
        projetos: "Projects",
        projetosDescricao: "Explore some of the projects I have developed throughout my learning journey.",
        acessarProjeto: "View project",
        codigoFonte: "View source code",
        publicado: "Published",
        formacao: "Academic education",
        modalidade: "Study mode",
        concluido: "Completed",
        andamento: "In progress",
        tecnologias: "Technologies",
        tecnologiasDescricao: "Explore the technologies and tools I use and am currently developing throughout my journey in IT.",
        programacao: "Programming",
        programacaoDescricao: "Programming languages I am studying and applying in projects.",
        bancoDados: "Database",
        bancoDadosDescricao: "Technologies for data storage and management.",
        ferramentas: "Tools and Development",
        ferramentasDescricao: "Tools I use to develop, version and integrate projects.",
        produtividade: "Productivity and AI",
        produtividadeDescricao: "Tools that support my learning and improve my productivity.",
        contato: "Contact",
        contatoDescricao: "Have an opportunity or project in mind? Feel free to contact me.",
        vamosConversar: "Let's talk!",
        meuLinkedin: "My LinkedIn",
        meuGithub: "My GitHub",
        enviarEmail: "Send email",
        nome: "Name",
        email: "Email",
        assunto: "Subject",
        mensagem: "Message",
        placeholderNome: "Enter your name",
        placeholderEmail: "Enter your email",
        placeholderAssunto: "Message subject",
        placeholderMensagem: "Write your message",
        enviar: "Send message",
        rodape: "Pedro Henrique Martins Ribeiro. All rights reserved."
    }
};

// ======================================
// TRADUÇÃO DOS DADOS
// ======================================

const dicionarioDados = {
    "Belo Horizonte": "Belo Horizonte",
    "Português": "Portuguese",
    "Inglês": "English",
    "Nativo": "Native",
    "Intermediário": "Intermediate",
    "Básico": "Basic",
    "Em aprendizado": "Currently learning",
    "Em desenvolvimento": "In development",
    "Conhecimentos em desenvolvimento": "Developing knowledge",
    "Utilização de ferramentas de IA": "Use of AI tools",
    "Git e GitHub": "Git and GitHub",
    "Inteligência Artificial": "Artificial Intelligence",
    "Dashboard Financeiro": "Financial Dashboard",
    "Publicado": "Published",
    "Concluído": "Completed",
    "Em andamento": "In progress",
    "Em uso": "Currently using",
    "Conhecimento aplicado": "Applied knowledge",

    "Bacharelado em Sistemas de Informação": "Bachelor's Degree in Information Systems",
    "MBA em Logística e Gestão da Cadeia de Suprimentos": "MBA in Logistics and Supply Chain Management",
    "Tecnólogo em Logística": "Associate Degree in Logistics",
    "Faculdade UNA": "UNA College",
    "Faculdade Anhanguera": "Anhanguera College",
    "Faculdade Pitágoras": "Pitágoras College",
    "EAD": "Online",

    "Assistente de Suprimentos": "Supply Assistant",

    "Profissional em transição de carreira para a área de Tecnologia da Informação, estudante de Sistemas de Informação e com experiência profissional em Suprimentos e Compras. Atualmente desenvolve conhecimentos em programação, tecnologias e criação de projetos pessoais.":
        "Professional transitioning into Information Technology, currently studying Information Systems and bringing professional experience in Supply Chain and Procurement. Currently developing skills in programming, technology and personal projects.",

    "Atuação em processos de suprimentos e compras.":
        "Worked with supply chain and procurement processes.",
    "Realização de cotações e acompanhamento de fornecedores.":
        "Prepared quotations and followed up with suppliers.",
    "Apoio ao controle e organização de suprimentos.":
        "Supported supply control and organization.",
    "Acompanhamento de demandas internas e processos operacionais.":
        "Monitored internal demands and operational processes.",

    "Atuação nos processos de compras e suprimentos.":
        "Worked with purchasing and supply processes.",
    "Realização de cotações de produtos e serviços.":
        "Prepared quotations for products and services.",
    "Gestão e acompanhamento de estoque.":
        "Managed and monitored inventory.",
    "Relacionamento com fornecedores, clientes e colaboradores.":
        "Maintained relationships with suppliers, customers and employees.",
    "Apoio ao controle de frota e atividades operacionais.":
        "Supported fleet management and operational activities.",
    "Acompanhamento de processos e demandas de suprimentos.":
        "Monitored supply processes and demands.",

    "Plataforma de acompanhamento do mercado financeiro brasileiro, reunindo informações sobre ações, dólar, dividendos e criptomoedas.":
        "A platform for monitoring the Brazilian financial market, bringing together information about stocks, the US dollar, dividends and cryptocurrencies.",

    "Projeto desenvolvido com auxílio de ferramentas de Inteligência Artificial.":
        "Project developed with the assistance of Artificial Intelligence tools."
};

function traduzirDado(valor) {
    if (idiomaAtual === "pt") {
        return valor;
    }

    return dicionarioDados[valor] || valor;
}

function texto(chave) {
    return traducoes[idiomaAtual][chave];
}

// ======================================
// LOGOTIPOS
// ======================================

const logosInstituicoes = {
    "Faculdade UNA": "https://images.seeklogo.com/logo-png/33/1/faculdade-una-logo-png_seeklogo-339716.png",
    "Faculdade Anhanguera": "https://iconlogovector.com/uploads/images/2026/04/lg-69f28fb00f378-Anhanguera.webp",
    "Faculdade Pitágoras": "https://images.seeklogo.com/logo-png/21/1/faculdade-pitagoras-logo-png_seeklogo-216203.png"
};

const logosEmpresas = {
    "Valence JCB": "https://media.licdn.com/dms/image/v2/D4D05AQF3qq4UcGmJPA/feedshare-thumbnail_720_1280/feedshare-thumbnail_720_1280/0/1727358666150?e=2147483647&t=0AzpbSIO1UXZ4hdPtSDcIJel6Z9LOcBBVE3qVEtXivw&v=beta",
    "JB Conservadora": "https://images.seeklogo.com/logo-png/36/1/jb-conservadora-logo-png_seeklogo-365634.png"
};

// ======================================
// NAVEGAÇÃO ENTRE AS PÁGINAS
// ======================================

const paginas = document.querySelectorAll(".page");
const linksMenu = document.querySelectorAll(".nav-links a");

function abrirPagina(id) {
    const pagina = document.getElementById(id);

    if (!pagina || !pagina.classList.contains("page")) {
        id = "inicio";
    }

    paginas.forEach((item) => {
        item.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    linksMenu.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${id}`
        );
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    history.replaceState(null, "", `#${id}`);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        const destino = link.getAttribute("href").substring(1);
        abrirPagina(destino || "inicio");
    });
});

const paginaInicial = window.location.hash.substring(1);
abrirPagina(paginaInicial || "inicio");

// ======================================
// TEMA CLARO E ESCURO
// ======================================

const botaoTema = document.getElementById("theme-toggle");

function atualizarBotaoTema() {
    if (!botaoTema) return;

    if (document.body.classList.contains("light")) {
        botaoTema.textContent = "☾";
        botaoTema.setAttribute("aria-label", "Ativar tema escuro");
    } else {
        botaoTema.textContent = "☀";
        botaoTema.setAttribute("aria-label", "Ativar tema claro");
    }
}

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "claro") {
    document.body.classList.add("light");
}

atualizarBotaoTema();

if (botaoTema) {
    botaoTema.addEventListener("click", () => {
        document.body.classList.toggle("light");

        const temaAtual = document.body.classList.contains("light")
            ? "claro"
            : "escuro";

        localStorage.setItem("tema", temaAtual);
        atualizarBotaoTema();
    });
}

// ======================================
// IDADE E DATAS
// ======================================

function calcularIdade(dataNascimento) {
    const nascimento = new Date(`${dataNascimento}T00:00:00`);
    const hoje = new Date();

    let idade = hoje.getFullYear() - nascimento.getFullYear();

    const aindaNaoFezAniversario =
        hoje.getMonth() < nascimento.getMonth() ||
        (hoje.getMonth() === nascimento.getMonth() &&
            hoje.getDate() < nascimento.getDate());

    if (aindaNaoFezAniversario) {
        idade--;
    }

    return idade;
}

function formatarData(data) {
    const [ano, mes] = data.split("-");

    const nomesMeses = idiomaAtual === "pt"
        ? [
            "Janeiro", "Fevereiro", "Março", "Abril",
            "Maio", "Junho", "Julho", "Agosto",
            "Setembro", "Outubro", "Novembro", "Dezembro"
        ]
        : [
            "January", "February", "March", "April",
            "May", "June", "July", "August",
            "September", "October", "November", "December"
        ];

    return `${nomesMeses[Number(mes) - 1]}/${ano}`;
}

function obterStatusCurso(curso) {
    if (curso.concluido) {
        return texto("concluido");
    }

    const hoje = new Date();
    const conclusao = new Date(`${curso.conclusao}T23:59:59`);

    return hoje <= conclusao
        ? texto("andamento")
        : texto("concluido");
}

// ======================================
// ÍCONES DO APRENDIZADO CONTÍNUO
// ======================================

function carregarIconesAprendizado() {
    const container = document.querySelector(".destaque-tecnologias");

    if (!container) return;

    const icones = [
        {
            nome: "Python",
            imagem: "https://cdn.simpleicons.org/python/3776AB"
        },
        {
            nome: "SQL",
            imagem: "",
            svg: `
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <ellipse cx="12" cy="5" rx="8" ry="3"/>
                    <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/>
                    <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>
                </svg>
            `
        },
        {
            nome: "Git",
            imagem: "https://cdn.simpleicons.org/git/F05032"
        },
        {
            nome: "APIs",
            imagem: "",
            svg: `
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5 3 12l5 7"/>
                    <path d="m16 5 5 7-5 7"/>
                    <path d="m14 3-4 18"/>
                </svg>
            `
        }
    ];

    container.innerHTML = icones.map(icone => `
        <span
            class="destaque-icone"
            title="${icone.nome}"
            role="img"
            aria-label="${icone.nome}"
        >
            ${icone.imagem
                ? `<img src="${icone.imagem}" alt="" loading="lazy">`
                : icone.svg
            }
        </span>
    `).join("");
}

// ======================================
// PÁGINA INICIAL
// ======================================

function carregarInicio() {
    const secao = document.getElementById("inicio");

    if (!secao) return;

    secao.querySelector(".inicio-etiqueta").textContent =
        texto("inicioEtiqueta");

    secao.querySelector("h1").innerHTML =
        `${texto("inicioTitulo")} <span>${texto("inicioNome")}</span>`;

    secao.querySelector("h2").textContent =
        texto("inicioSubtitulo");

    secao.querySelector(".inicio-conteudo > p").textContent =
        texto("inicioDescricao");

    const botoes = secao.querySelectorAll(".inicio-acoes a");

    if (botoes[0]) botoes[0].textContent = texto("projetosBotao");
    if (botoes[1]) botoes[1].textContent = texto("contatoBotao");
    if (botoes[2]) botoes[2].textContent = texto("curriculoBotao");

    secao.querySelector(".destaque-card h3").textContent =
        texto("aprendizado");

    secao.querySelector(".destaque-card p").textContent =
        texto("aprendizadoDescricao");

    carregarIconesAprendizado();

    const linksRedes = secao.querySelectorAll(".inicio-redes a");

    const nomesRedes = [
        texto("meuGithub"),
        texto("meuLinkedin")
    ];

    linksRedes.forEach((link, indice) => {
        if (!nomesRedes[indice]) return;

        link.setAttribute("aria-label", nomesRedes[indice]);
        link.setAttribute("title", nomesRedes[indice]);
    });
}

// ======================================
// PÁGINA SOBRE MIM
// ======================================

function carregarSobre() {
    const secao = document.getElementById("sobre");
    if (!secao) return;

    const idade = calcularIdade(dadosPortfolio.pessoal.nascimento);

    secao.innerHTML = `
        <h1>${texto("sobre")}</h1>

        <div class="conteudo-sobre">
            <p>${traduzirDado(dadosPortfolio.sobre.descricao)}</p>

            <div class="informacoes-pessoais">
                <div class="info-card">
                    <strong>${texto("idade")}</strong>
                    <span>${idade} ${idiomaAtual === "pt" ? "anos" : "years old"}</span>
                </div>

                <div class="info-card">
                    <strong>${texto("localizacao")}</strong>
                    <span>
                        ${dadosPortfolio.pessoal.cidade} -
                        ${dadosPortfolio.pessoal.estado}
                    </span>
                </div>
            </div>

            <h2>${texto("experiencia")}</h2>

            <div class="lista-experiencias">
                ${dadosPortfolio.experiencias.map(experiencia => `
                    <article class="info-card card-experiencia">
                        <div class="logo-empresa">
                            <img
                                src="${logosEmpresas[experiencia.empresa] || ""}"
                                alt="Logo ${experiencia.empresa}"
                                loading="lazy"
                            >
                        </div>

                        <div class="dados-experiencia">
                            <h3>${experiencia.empresa}</h3>
                            <strong>${traduzirDado(experiencia.cargo)}</strong>

                            <p>
                                ${formatarData(experiencia.inicio)}
                                ${idiomaAtual === "pt" ? "até" : "to"}
                                ${formatarData(experiencia.fim)}
                            </p>

                            <ul>
                                ${experiencia.atividades.map(atividade => `
                                    <li>${traduzirDado(atividade)}</li>
                                `).join("")}
                            </ul>
                        </div>
                    </article>
                `).join("")}
            </div>

            <h2>${texto("idiomas")}</h2>

            <div class="lista-idiomas">
                ${dadosPortfolio.sobre.idiomas.map(idioma => {
                    const bandeira = idioma.nome === "Português"
                        ? "https://flagcdn.com/w80/br.png"
                        : "https://flagcdn.com/w80/gb.png";

                    return `
                        <div class="info-card card-idioma">
                            <span class="bandeira-idioma" aria-hidden="true">
                                <img
                                    src="${bandeira}"
                                    alt=""
                                    loading="lazy"
                                    style="width: 42px; height: 28px; object-fit: cover; border-radius: 4px;"
                                >
                            </span>

                            <div>
                                <strong>${traduzirDado(idioma.nome)}</strong>
                                <span>${traduzirDado(idioma.nivel)}</span>
                            </div>
                        </div>
                    `;
                }).join("")}
            </div>
        </div>
    `;
}

// ======================================
// PÁGINA PROJETOS
// ======================================

function carregarProjetos() {
    const secao = document.getElementById("projetos");
    if (!secao) return;

    secao.innerHTML = `
        <h1>${texto("projetos")}</h1>

        <p class="contato-descricao">
            ${texto("projetosDescricao")}
        </p>

        <div class="grade-projetos">
            ${dadosPortfolio.projetos.map(projeto => `
                <article class="projeto-card">
                    ${projeto.imagem
                        ? `
                            <img
                                src="${projeto.imagem}"
                                alt="${idiomaAtual === "pt" ? "Imagem do projeto" : "Project image"} ${projeto.nome}"
                                class="imagem-projeto"
                                loading="lazy"
                            >
                        `
                        : `
                            <div class="imagem-projeto">
                                ${idiomaAtual === "pt" ? "Imagem do projeto" : "Project image"}
                            </div>
                        `
                    }

                    <div class="projeto-conteudo">
                        <span class="categoria">
                            ${traduzirDado(projeto.categoria)}
                        </span>

                        <h2>${projeto.nome}</h2>

                        <p>${traduzirDado(projeto.descricao)}</p>

                        <span class="status-projeto ${projeto.status === "Publicado" ? "publicado" : ""}">
                            ${traduzirDado(projeto.status)}
                        </span>

                        ${projeto.desenvolvimento
                            ? `
                                <p class="descricao-desenvolvimento">
                                    ${traduzirDado(projeto.desenvolvimento)}
                                </p>
                            `
                            : ""
                        }

                        <div class="botoes-projeto">
                            ${projeto.demonstracao
                                ? `
                                    <a
                                        href="${projeto.demonstracao}"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="botao-projeto"
                                    >
                                        ${texto("acessarProjeto")}
                                    </a>
                                `
                                : ""
                            }

                            ${projeto.repositorio
                                ? `
                                    <a
                                        href="${projeto.repositorio}"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="botao-repositorio"
                                    >
                                        ${texto("codigoFonte")}
                                    </a>
                                `
                                : ""
                            }
                        </div>
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}

// ======================================
// PÁGINA FORMAÇÃO
// ======================================

function carregarFormacao() {
    const secao = document.getElementById("formacao");
    if (!secao) return;

    secao.innerHTML = `
        <h1>${texto("formacao")}</h1>

        <div class="lista-formacao">
            ${dadosPortfolio.formacao.map(curso => {
                const status = obterStatusCurso(curso);
                const concluido = status === texto("concluido");

                return `
                    <article class="info-card card-formacao">
                        <div class="logo-instituicao">
                            <img
                                src="${logosInstituicoes[curso.instituicao] || ""}"
                                alt="Logo ${curso.instituicao}"
                                loading="lazy"
                            >
                        </div>

                        <div class="dados-formacao">
                            <h2>${traduzirDado(curso.curso)}</h2>
                            <p>${traduzirDado(curso.instituicao)}</p>

                            ${curso.modalidade
                                ? `<p>${texto("modalidade")}: ${traduzirDado(curso.modalidade)}</p>`
                                : ""
                            }

                            <p>
                                ${formatarData(curso.inicio)} -
                                ${formatarData(curso.conclusao)}
                            </p>

                            <span class="status-curso ${concluido ? "concluido" : ""}">
                                ${status}
                            </span>
                        </div>
                    </article>
                `;
            }).join("")}
        </div>
    `;
}

// ======================================
// PÁGINA TECNOLOGIAS
// ======================================

function carregarTecnologias() {
    const secao = document.getElementById("tecnologias");
    if (!secao) return;

    const categorias = [
        {
            titulo: texto("programacao"),
            descricao: texto("programacaoDescricao"),
            icone: "code",
            tecnologias: [
                {
                    nome: "Python",
                    imagem: "https://cdn.simpleicons.org/python/3776AB",
                    nivel: "Básico",
                    status: "Em desenvolvimento"
                }
            ]
        },
        {
            titulo: texto("bancoDados"),
            descricao: texto("bancoDadosDescricao"),
            icone: "database",
            tecnologias: [
                {
                    nome: "SQL",
                    imagem: "",
                    nivel: "Em aprendizado",
                    status: "Em desenvolvimento"
                }
            ]
        },
        {
            titulo: texto("ferramentas"),
            descricao: texto("ferramentasDescricao"),
            icone: "wrench",
            tecnologias: [
                {
                    nome: "Git",
                    imagem: "https://cdn.simpleicons.org/git/F05032",
                    nivel: "Conhecimentos em desenvolvimento",
                    status: "Em desenvolvimento"
                },
                {
                    nome: "GitHub",
                    imagem: "https://cdn.simpleicons.org/github",
                    nivel: "Conhecimentos em desenvolvimento",
                    status: "Em desenvolvimento"
                },
                {
                    nome: "VS Code",
                    imagem: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
                    nivel: "Em uso",
                    status: "Em desenvolvimento"
                },
                {
                    nome: "APIs",
                    imagem: "https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6/svgs/solid/code-branch.svg",
                    nivel: "Conhecimentos em desenvolvimento",
                    status: "Em desenvolvimento"
                }
            ]
        },
        {
            titulo: texto("produtividade"),
            descricao: texto("produtividadeDescricao"),
            icone: "sparkles",
            tecnologias: [
                {
                    nome: "Excel",
                    imagem: "https://img.icons8.com/color/96/microsoft-excel-2019--v1.png",
                    nivel: "Intermediário",
                    status: "Conhecimento aplicado"
                },
                {
                    nome: "Word",
                    imagem: "https://img.icons8.com/color/96/microsoft-word-2019--v1.png",
                    nivel: "Intermediário",
                    status: "Conhecimento aplicado"
                },
                {
                    nome: "Inteligência Artificial",
                    imagem: "https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6/svgs/solid/brain.svg",
                    nivel: "Utilização de ferramentas de IA",
                    status: "Em desenvolvimento"
                }
            ]
        }
    ];

    const icones = {
        code: `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m8 5-7 7 7 7M16 5l7 7-7 7M14 3l-4 18"/>
            </svg>
        `,
        database: `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <ellipse cx="12" cy="5" rx="9" ry="3"/>
                <path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/>
                <path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>
            </svg>
        `,
        wrench: `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L2 19l3 3 6.3-6.3a5 5 0 0 0 6.4-6.4L14 13l-3-3z"/>
            </svg>
        `,
        sparkles: `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z"/>
                <path d="m19 14 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z"/>
            </svg>
        `
    };

    secao.innerHTML = `
        <h1>${texto("tecnologias")}</h1>

        <p class="descricao-tecnologias">
            ${texto("tecnologiasDescricao")}
        </p>

        <div class="grade-categorias-tecnologias">
            ${categorias.map(categoria => `
                <article class="categoria-tecnologia-card">
                    <div class="categoria-tecnologia-cabecalho">
                        <div class="categoria-tecnologia-icone">
                            ${icones[categoria.icone] || ""}
                        </div>

                        <div>
                            <h2>${categoria.titulo}</h2>
                            <p>${categoria.descricao}</p>
                        </div>
                    </div>

                    <div class="lista-tecnologias">
                        ${categoria.tecnologias.map(tecnologia => `
                            <div class="item-tecnologia">
                                <div class="item-tecnologia-icone">
                                    ${tecnologia.imagem
                                        ? `<img src="${tecnologia.imagem}" alt="Logo ${tecnologia.nome}" loading="lazy" onerror="this.style.display='none'">`
                                        : tecnologia.nome === "SQL"
                                            ? icones.database
                                            : tecnologia.nome === "APIs"
                                                ? '<span class="api-icone">API</span>'
                                                : ""
                                    }
                                </div>

                                <h3>${tecnologia.nome}</h3>
                                <p>${traduzirDado(tecnologia.nivel)}</p>
                                <span>${traduzirDado(tecnologia.status)}</span>
                            </div>
                        `).join("")}
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}

// ======================================
// PÁGINA CONTATO
// ======================================

function carregarContato() {
    const secao = document.getElementById("contato");
    if (!secao) return;

    secao.querySelector("h1").textContent = texto("contato");
    secao.querySelector(".contato-descricao").textContent =
        texto("contatoDescricao");

    secao.querySelector(".contato-informacoes h2").textContent =
        texto("vamosConversar");

    const links = secao.querySelectorAll(".contato-informacoes a");

    const nomesLinks = [
        texto("enviarEmail"),
        texto("meuLinkedin"),
        texto("meuGithub")
    ];

    links.forEach((link, indice) => {
        if (!nomesLinks[indice]) return;

        link.setAttribute("aria-label", nomesLinks[indice]);
        link.setAttribute("title", nomesLinks[indice]);
    });

    const rotulos = {
        nome: texto("nome"),
        email: texto("email"),
        assunto: texto("assunto"),
        mensagem: texto("mensagem")
    };

    Object.keys(rotulos).forEach(campo => {
        const label = secao.querySelector(`label[for="${campo}"]`);

        if (label) {
            label.textContent = rotulos[campo];
        }
    });

    const campoNome = document.getElementById("nome");
    const campoEmail = document.getElementById("email");
    const campoAssunto = document.getElementById("assunto");
    const campoMensagem = document.getElementById("mensagem");
    const botaoEnviar = secao.querySelector('button[type="submit"]');

    if (campoNome) campoNome.placeholder = texto("placeholderNome");
    if (campoEmail) campoEmail.placeholder = texto("placeholderEmail");
    if (campoAssunto) campoAssunto.placeholder = texto("placeholderAssunto");
    if (campoMensagem) campoMensagem.placeholder = texto("placeholderMensagem");
    if (botaoEnviar) botaoEnviar.textContent = texto("enviar");
}

// ======================================
// RODAPÉ
// ======================================

function carregarRodape() {
    const ano = new Date().getFullYear();
    const anoElemento = document.getElementById("current-year");
    const textoRodape = document.querySelector("footer p");

    if (anoElemento) {
        anoElemento.textContent = ano;
    }

    if (textoRodape) {
        textoRodape.innerHTML = `© ${ano} ${texto("rodape")}`;
    }
}

// ======================================
// ATUALIZAR TODO O IDIOMA
// ======================================

function atualizarIdioma() {
    const textos = traducoes[idiomaAtual];

    linksMenu.forEach((link, indice) => {
        if (textos.menu[indice]) {
            link.textContent = textos.menu[indice];
        }
    });

    carregarInicio();
    carregarSobre();
    carregarProjetos();
    carregarFormacao();
    carregarTecnologias();
    carregarContato();
    carregarRodape();

    if (botaoIdioma) {
        botaoIdioma.textContent = idiomaAtual === "pt" ? "EN" : "PT";
    }

    document.documentElement.lang =
        idiomaAtual === "pt" ? "pt-BR" : "en";
}

if (botaoIdioma) {
    botaoIdioma.addEventListener("click", () => {
        idiomaAtual = idiomaAtual === "pt" ? "en" : "pt";
        atualizarIdioma();
    });
}

// ======================================
// CARREGAR CONTEÚDO INICIAL
// ======================================

function carregarConteudoPortfolio() {
    carregarInicio();
    carregarSobre();
    carregarProjetos();
    carregarFormacao();
    carregarTecnologias();
    carregarContato();
    carregarRodape();
}

carregarConteudoPortfolio();
