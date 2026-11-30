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
        tecnologiasDescricao: "Tecnologias e ferramentas que utilizo e estou desenvolvendo durante minha jornada na área de TI.",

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
        tecnologiasDescricao: "Technologies and tools I use and am currently learning throughout my journey in IT.",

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

function traduzirDado(texto) {
    if (idiomaAtual === "pt") {
        return texto;
    }

    return dicionarioDados[texto] || texto;
}

function texto(chave) {
    return traducoes[idiomaAtual][chave];
}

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

botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const temaAtual = document.body.classList.contains("light")
        ? "claro"
        : "escuro";

    localStorage.setItem("tema", temaAtual);

    atualizarBotaoTema();
});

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
// PÁGINA INICIAL
// ======================================

function carregarInicio() {
    const secao = document.getElementById("inicio");

    secao.querySelector(".inicio-etiqueta").textContent =
        texto("inicioEtiqueta");

    secao.querySelector("h1").innerHTML =
        `${texto("inicioTitulo")} <span>${texto("inicioNome")}</span>`;

    secao.querySelector("h2").textContent =
        texto("inicioSubtitulo");

    secao.querySelector(".inicio-conteudo > p").textContent =
        texto("inicioDescricao");

    const botoes = secao.querySelectorAll(".inicio-acoes a");

    botoes[0].textContent = texto("projetosBotao");
    botoes[1].textContent = texto("contatoBotao");
    botoes[2].textContent = texto("curriculoBotao");

    secao.querySelector(".destaque-card h3").textContent =
        texto("aprendizado");

    secao.querySelector(".destaque-card p").textContent =
        texto("aprendizadoDescricao");

    // Ícones sociais do início: atualiza só o nome acessível, sem apagar o ícone
    const linksRedes = secao.querySelectorAll(".inicio-redes a");

    const nomesRedes = [
        texto("meuGithub"),
        texto("meuLinkedin")
    ];

    linksRedes.forEach((link, indice) => {
        link.setAttribute("aria-label", nomesRedes[indice]);
        link.setAttribute("title", nomesRedes[indice]);
    });
}

// ======================================
// PÁGINA SOBRE MIM
// ======================================

function carregarSobre() {
    const secao = document.getElementById("sobre");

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
                    <article class="info-card">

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

                    </article>
                `).join("")}

            </div>

            <h2>${texto("idiomas")}</h2>

            <div class="lista-idiomas">

                ${dadosPortfolio.sobre.idiomas.map(idioma => `
                    <div class="info-card">
                        <strong>${traduzirDado(idioma.nome)}</strong>
                        <span>${traduzirDado(idioma.nivel)}</span>
                    </div>
                `).join("")}

            </div>

        </div>
    `;
}

// ======================================
// PÁGINA PROJETOS
// ======================================

function carregarProjetos() {
    const secao = document.getElementById("projetos");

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

    secao.innerHTML = `
        <h1>${texto("formacao")}</h1>

        <div class="lista-formacao">

            ${dadosPortfolio.formacao.map(curso => {
                const status = obterStatusCurso(curso);
                const concluido = status === texto("concluido");

                return `
                    <article class="info-card">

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

    const logos = {
        "Python": [
            {
                imagem: "https://cdn.simpleicons.org/python/3776AB",
                nome: "Python"
            }
        ],

        "SQL": [
            {
                imagem: "https://cdn.simpleicons.org/postgresql/4169E1",
                nome: "PostgreSQL"
            }
        ],

        "Git e GitHub": [
            {
                imagem: "https://cdn.simpleicons.org/git/F05032",
                nome: "Git"
            },
            {
                // Preto por padrão; o CSS inverte para branco no tema escuro
                imagem: "https://cdn.simpleicons.org/github",
                nome: "GitHub"
            }
        ],

        "APIs": [
            {
                imagem: "https://cdn.simpleicons.org/fastapi/009688",
                nome: "FastAPI"
            }
        ],

        "Inteligência Artificial": [
            {
                imagem: "https://icons.iconarchive.com/icons/simpleicons-team/simple/128/openai-icon.png",
                nome: "OpenAI"
            }
        ],

        "Excel": [
            {
                imagem: "https://icons.iconarchive.com/icons/simpleicons-team/simple/128/microsoft-excel-icon.png",
                nome: "Microsoft Excel"
            }
        ]
    };

    secao.innerHTML = `
        <h1>${texto("tecnologias")}</h1>

        <p class="descricao-tecnologias">
            ${texto("tecnologiasDescricao")}
        </p>

        <div class="grade-tecnologias">

            ${dadosPortfolio.tecnologias.map(tecnologia => `
                <article class="info-card tecnologia-card">

                    <div class="tecnologia-logos">
                        ${(logos[tecnologia.nome] || []).map(logo => `
                            <img
                                src="${logo.imagem}"
                                alt="Logo ${logo.nome}"
                                class="tecnologia-logo"
                                loading="lazy"
                            >
                        `).join("")}
                    </div>

                    <h2>${traduzirDado(tecnologia.nome)}</h2>

                    <p>${traduzirDado(tecnologia.nivel)}</p>

                    <span>${traduzirDado(tecnologia.status)}</span>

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

    secao.querySelector("h1").textContent =
        texto("contato");

    secao.querySelector(".contato-descricao").textContent =
        texto("contatoDescricao");

    secao.querySelector(".contato-informacoes h2").textContent =
        texto("vamosConversar");

    // Ícones de contato: atualiza só o nome acessível, sem apagar o ícone
    const links = secao.querySelectorAll(".contato-informacoes a");

    const nomesLinks = [
        texto("enviarEmail"),
        texto("meuLinkedin"),
        texto("meuGithub")
    ];

    links.forEach((link, indice) => {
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

    document.getElementById("nome").placeholder =
        texto("placeholderNome");

    document.getElementById("email").placeholder =
        texto("placeholderEmail");

    document.getElementById("assunto").placeholder =
        texto("placeholderAssunto");

    document.getElementById("mensagem").placeholder =
        texto("placeholderMensagem");

    secao.querySelector('button[type="submit"]').textContent =
        texto("enviar");
}

// ======================================
// RODAPÉ
// ======================================

function carregarRodape() {
    const ano = new Date().getFullYear();

    document.getElementById("current-year").textContent = ano;

    document.querySelector("footer p").innerHTML =
        `© ${ano} ${texto("rodape")}`;
}

// ======================================
// ATUALIZAR TODO O IDIOMA
// ======================================

function atualizarIdioma() {
    const textos = traducoes[idiomaAtual];

    linksMenu.forEach((link, indice) => {
        link.textContent = textos.menu[indice];
    });

    carregarInicio();
    carregarSobre();
    carregarProjetos();
    carregarFormacao();
    carregarTecnologias();
    carregarContato();
    carregarRodape();

    botaoIdioma.textContent =
        idiomaAtual === "pt" ? "EN" : "PT";

    document.documentElement.lang =
        idiomaAtual === "pt" ? "pt-BR" : "en";
}

botaoIdioma.addEventListener("click", () => {
    idiomaAtual = idiomaAtual === "pt" ? "en" : "pt";

    atualizarIdioma();
});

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