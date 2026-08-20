// ==========================================
// DAYANE TRANÇAS
// script.js
// ==========================================

// ================================
// ANIMAÇÃO AO ROLAR A PÁGINA
// ================================

const elementos = document.querySelectorAll("section, .card, .foto, .avaliacao");

function revelarElementos() {

    const alturaTela = window.innerHeight;

    elementos.forEach((elemento) => {

        const topo = elemento.getBoundingClientRect().top;

        if (topo < alturaTela - 100) {

            elemento.style.opacity = "1";
            elemento.style.transform = "translateY(0)";

        }

    });

}

elementos.forEach((elemento) => {

    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(40px)";
    elemento.style.transition = "all .7s ease";

});

window.addEventListener("scroll", revelarElementos);
window.addEventListener("load", revelarElementos);

// ================================
// HEADER
// ================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "#e63d77";
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,.15)";

    } else {

        header.style.background = "#ff4f8b";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,.08)";

    }

});

// ================================
// BOTÃO VOLTAR AO TOPO
// ================================

const botaoTopo = document.createElement("button");

botaoTopo.innerHTML = "↑";

botaoTopo.className = "voltar-topo";

document.body.appendChild(botaoTopo);

Object.assign(botaoTopo.style, {

    position: "fixed",
    right: "25px",
    bottom: "105px",
    width: "55px",
    height: "55px",
    border: "none",
    borderRadius: "50%",
    background: "#ff4f8b",
    color: "#fff",
    fontSize: "24px",
    cursor: "pointer",
    display: "none",
    zIndex: "998",
    boxShadow: "0 8px 20px rgba(0,0,0,.2)",
    transition: ".3s"

});

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        botaoTopo.style.display = "block";

    } else {

        botaoTopo.style.display = "none";

    }

});

botaoTopo.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// ================================
// GALERIA (PREPARADA PARA O FUTURO)
// ================================

document.querySelectorAll(".foto img").forEach((img) => {

    img.style.cursor = "pointer";

    img.addEventListener("click", () => {

        window.open(img.src, "_blank");

    });

});

// ================================
// EFEITO NOS CARDS
// ================================

document.querySelectorAll(".card").forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

// ================================
// MENSAGEM
// ================================

window.addEventListener("load", () => {

    console.log("====================================");
    console.log("🌸 Dayane Tranças");
    console.log("Site carregado com sucesso!");
    console.log("====================================");

});
// =============================
// CARROSSEL
// =============================

document.querySelectorAll(".carousel").forEach(carousel => {

    const slides = carousel.querySelector(".slides");

    const imagens = carousel.querySelectorAll("img");

    const prev = carousel.querySelector(".prev");

    const next = carousel.querySelector(".next");

    let index = 0;

    function atualizar(){

        slides.style.transform =
        `translateX(-${index * 100}%)`;

    }

    next.addEventListener("click",()=>{

        index++;

        if(index>=imagens.length){

            index=0;

        }

        atualizar();

    });

    prev.addEventListener("click",()=>{

        index--;

        if(index<0){

            index=imagens.length-1;

        }

        atualizar();

    });

});