
/* =================================
   VINIL E MENU
================================= */

const record = document.getElementById("record");
const navbar = document.getElementById("navbar");
const languageSwitch = document.querySelector(".language-switch");
const conteudoSite = document.getElementById("conteudo-site");
const footer = document.querySelector(".footer");

if (record) {
    record.addEventListener("click", function() {

        // Animar o disco
        record.classList.toggle("is-spinning");
        record.classList.toggle("is-small");

        // Mostrar ou esconder a navbar
        if (navbar) {
            navbar.classList.toggle("is-visible");
        }

        // Mostrar ou esconder os idiomas
        if (languageSwitch) {
            languageSwitch.classList.toggle("is-visible");
        }

        // Mostrar ou esconder o resto do portefólio
        if (conteudoSite) {
            conteudoSite.classList.toggle("is-visible");
        }

        // Mostrar ou esconder o footer
        if (footer) {
            footer.classList.toggle("is-visible");
        }

    });
}


/* =================================
   GALERIA DE PROJETOS DA HOME
================================= */

const imagensContainer = document.querySelector(".imagens-projetos");
const janelaProjetos = document.querySelector(".janela-projetos");

const imagens = imagensContainer
    ? Array.from(imagensContainer.querySelectorAll("img"))
    : [];

const botaoAnterior = document.querySelector(".seta-esquerda");
const botaoSeguinte = document.querySelector(".seta-direita");

let indice = 0;

function moverGaleria() {

    if (imagens.length === 0 || !imagensContainer) return;

    const imagem = imagens[0];
    const gap = 20;
    const largura = imagem.getBoundingClientRect().width;

    imagensContainer.scrollTo({
        left: indice * (largura + gap),
        behavior: "smooth"
    });
}

// SETA DIREITA

if (botaoSeguinte) {
    botaoSeguinte.addEventListener("click", function() {

        const imagensVisiveis = window.innerWidth >= 992 ? 3 : 2;

        if (indice < imagens.length - imagensVisiveis) {
            indice++;
            moverGaleria();
        }

    });
}

// SETA ESQUERDA

if (botaoAnterior) {
    botaoAnterior.addEventListener("click", function() {

        if (indice > 0) {
            indice--;
            moverGaleria();
        }

    });
}


/* =================================
   LIGHTBOX
   HOME E PÁGINA DE PROJETOS
================================= */

const lightbox = document.getElementById("lightbox");
const imagemAmpliada = document.getElementById("imagem-ampliada");
const botaoFechar = document.getElementById("fechar");

// ABRIR FOTOGRAFIA

function abrirLightbox(event) {

    const imagem = event.target.closest("img");

    if (!imagem || !lightbox || !imagemAmpliada) return;

    imagemAmpliada.src = imagem.src;
    imagemAmpliada.alt = imagem.alt;

    lightbox.classList.add("ativo");
}

// GALERIA DA HOME

if (janelaProjetos) {
    janelaProjetos.addEventListener("click", abrirLightbox);
}

// GALERIA DA PÁGINA DE PROJETOS

const grelhaProjetos = document.querySelector(
    ".pagina-projetos .grelha-projetos"
);

if (grelhaProjetos) {
    grelhaProjetos.addEventListener("click", abrirLightbox);
}

// FECHAR NO X

if (botaoFechar && lightbox) {
    botaoFechar.addEventListener("click", function() {
        lightbox.classList.remove("ativo");
    });
}

// FECHAR AO CLICAR FORA

if (lightbox) {
    lightbox.addEventListener("click", function(event) {

        if (event.target === lightbox) {
            lightbox.classList.remove("ativo");
        }

    });
}

// FECHAR COM ESC

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && lightbox) {
        lightbox.classList.remove("ativo");
    }

});


/* =================================
   CARROSSEL DE VÍDEOS
   PÁGINA DE PROJETOS
================================= */

const videos = document.querySelectorAll(
    ".pagina-projetos .video-projeto"
);

const setaAnterior = document.querySelector(
    ".pagina-projetos .seta-anterior"
);

const setaSeguinte = document.querySelector(
    ".pagina-projetos .seta-seguinte"
);

const contadorVideos = document.querySelector(
    ".pagina-projetos .contador-videos"
);

let videoAtual = 0;

// MOSTRAR VÍDEO

function mostrarVideo(indice) {

    videos.forEach((video, i) => {

        video.classList.remove("ativo");

        if (i === indice) {
            video.classList.add("ativo");
        } else {
            video.pause();
            video.currentTime = 0;
        }

    });

    if (contadorVideos) {
        contadorVideos.textContent =
            `${indice + 1} / ${videos.length}`;
    }

}

// INICIAR E CONTROLAR O CARROSSEL

if (setaSeguinte && setaAnterior && videos.length > 0) {

    // Começar no primeiro vídeo e atualizar o contador
    mostrarVideo(videoAtual);

    // SETA DIREITA
    setaSeguinte.addEventListener("click", function() {

        videoAtual = (videoAtual + 1) % videos.length;

        mostrarVideo(videoAtual);

    });

    // SETA ESQUERDA
    setaAnterior.addEventListener("click", function() {

        videoAtual = (videoAtual - 1 + videos.length) % videos.length;

        mostrarVideo(videoAtual);

    });

}


/* PAGINAÇÃO DA GALERIA DE PROJETOS */

const grelhaPaginada = document.querySelector(
    ".pagina-projetos .grelha-projetos"
);

if (grelhaPaginada) {

    const todosProjetos = Array.from(grelhaPaginada.children);
    const projetosPorPagina = 6;
    const totalPaginas = Math.ceil(
        todosProjetos.length / projetosPorPagina
    );

    let paginaAtual = 1;

    const paginacao = document.createElement("nav");
    paginacao.className = "paginacao-projetos";
    paginacao.setAttribute("aria-label", "Páginas dos projetos");

    grelhaPaginada.after(paginacao);

    function mostrarPagina(numero) {

        paginaAtual = numero;

        const inicio = (paginaAtual - 1) * projetosPorPagina;
        const fim = inicio + projetosPorPagina;

        todosProjetos.forEach((projeto, indice) => {

            const visivel = indice >= inicio && indice < fim;

            projeto.style.display = visivel ? "" : "none";

            if (!visivel && projeto.tagName === "VIDEO") {
                projeto.pause();
                projeto.currentTime = 0;
            }
        });

        paginacao.innerHTML = "";

        const anterior = document.createElement("button");
        anterior.textContent = "‹";
        anterior.setAttribute("aria-label", "Página anterior");
        anterior.disabled = paginaAtual === 1;

        anterior.addEventListener("click", () => {
            mostrarPagina(paginaAtual - 1);
        });

        paginacao.appendChild(anterior);

        for (let i = 1; i <= totalPaginas; i++) {

            const botao = document.createElement("button");
            botao.textContent = i;

            if (i === paginaAtual) {
                botao.classList.add("ativo");
                botao.setAttribute("aria-current", "page");
            }

            botao.addEventListener("click", () => {
                mostrarPagina(i);
            });

            paginacao.appendChild(botao);
        }

        const seguinte = document.createElement("button");
        seguinte.textContent = "›";
        seguinte.setAttribute("aria-label", "Página seguinte");
        seguinte.disabled = paginaAtual === totalPaginas;

        seguinte.addEventListener("click", () => {
            mostrarPagina(paginaAtual + 1);
        });

        paginacao.appendChild(seguinte);
    }

    mostrarPagina(1);
}



/* CARROSSEL DE VISUALIZAÇÃO - SKILLS */

const trabalhosVisualizacaoSkills = [
    { tipo: "imagem", ficheiro: "Selecao/IMG_4099.JPG" },
    { tipo: "video", ficheiro: "Videos/projeto 9.mp4" },
    { tipo: "imagem", ficheiro: "Projetos/Cartaz Segunda Proposta.png" },
    { tipo: "video", ficheiro: "Videos/projeto 2.mp4" },
    { tipo: "imagem", ficheiro: "Projetos/Edição 1 - Cópia.png" }
];

const imagemVisualizacaoSkills = document.getElementById("imagem-visualizacao-skills");
const videoVisualizacaoSkills = document.getElementById("video-visualizacao-skills");
const anteriorSkills = document.querySelector(".visualizacao-anterior-skills");
const seguinteSkills = document.querySelector(".visualizacao-seguinte-skills");
const contadorSkills = document.getElementById("contador-visualizacao-skills");

let indiceSkills = 0;

function mostrarTrabalhoSkills() {

    const trabalho = trabalhosVisualizacaoSkills[indiceSkills];

    if (trabalho.tipo === "imagem") {
        videoVisualizacaoSkills.pause();
        videoVisualizacaoSkills.style.display = "none";

        imagemVisualizacaoSkills.src = trabalho.ficheiro;
        imagemVisualizacaoSkills.style.display = "block";
    }

    else {
        imagemVisualizacaoSkills.style.display = "none";

        videoVisualizacaoSkills.src = trabalho.ficheiro;
        videoVisualizacaoSkills.style.display = "block";
        videoVisualizacaoSkills.load();
    }

    if (contadorSkills) {
        contadorSkills.textContent =
            `${indiceSkills + 1} / ${trabalhosVisualizacaoSkills.length}`;
    }
}

if (imagemVisualizacaoSkills && videoVisualizacaoSkills && anteriorSkills && seguinteSkills) {

    mostrarTrabalhoSkills();

    anteriorSkills.addEventListener("click", function() {
        indiceSkills--;

        if (indiceSkills < 0) {
            indiceSkills = trabalhosVisualizacaoSkills.length - 1;
        }

        mostrarTrabalhoSkills();
    });

    seguinteSkills.addEventListener("click", function() {
        indiceSkills++;

        if (indiceSkills >= trabalhosVisualizacaoSkills.length) {
            indiceSkills = 0;
        }

        mostrarTrabalhoSkills();
    });
}



/* CARROSSEL DA FORMAÇÃO */

document.querySelectorAll(".formacao-carrossel").forEach(carrossel => {

    const slides = carrossel.querySelectorAll(".formacao-slide");
    const anterior = carrossel.querySelector(".formacao-anterior");
    const seguinte = carrossel.querySelector(".formacao-seguinte");

    let slideAtual = 0;

    function mostrarSlide(indice) {
        slides.forEach(slide => slide.classList.remove("ativo"));

        slides[indice].classList.add("ativo");
    }

    seguinte.addEventListener("click", () => {
        slideAtual = (slideAtual + 1) % slides.length;
        mostrarSlide(slideAtual);
    });

    anterior.addEventListener("click", () => {
        slideAtual = (slideAtual - 1 + slides.length) % slides.length;
        mostrarSlide(slideAtual);
    });

});
