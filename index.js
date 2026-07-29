console.log(cards);
console.log(btnAnterior);
console.log(btnProximo);
// ================================
// MENU MOBILE
// ================================

const menu = document.querySelector("nav");
const menuBtn = document.querySelector(".menu-btn");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
});


// ================================
// ROLAGEM SUAVE
// ================================

const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const id = this.getAttribute("href");

        document.querySelector(id).scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ================================
// HEADER AO ROLAR
// ================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.classList.add("scroll");

    }else{

        header.classList.remove("scroll");

    }

});


// ================================
// CARROSSEL DOS PRATOS
// ================================

const cards = document.querySelector(".cards");
const btnProximo = document.querySelector(".proximo");
const btnAnterior = document.querySelector(".anterior");
let posicao = 0;
const larguraCard = 250;
// Próximo
btnProximo.addEventListener("click", ()=>{
    posicao += larguraCard;
    cards.scrollTo({
        left: posicao,
        behavior:"smooth"
    });
});
// Anterior
btnAnterior.addEventListener("click", ()=>{
    posicao -= larguraCard;
    if(posicao < 0){
        posicao = 0;
    }
    cards.scrollTo({
        left: posicao,
        behavior:"smooth"
    });
});


// ================================
// AUTO SLIDE
// ================================

setInterval(()=>{

    posicao += larguraCard;

    if(posicao >= cards.scrollWidth){

        posicao = 0;

    }

    cards.scrollTo({

        left: posicao,

        behavior:"smooth"

    });

},4000);


// ================================
// BOTÃO VOLTAR AO TOPO
// ================================

const voltarTopo = document.querySelector(".topo");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        voltarTopo.classList.add("mostrar");

    }else{

        voltarTopo.classList.remove("mostrar");

    }

});

voltarTopo.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// ================================
// ANIMAÇÃO AO APARECER
// ================================

const elementos = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("mostrar");

        }

    });

});

elementos.forEach(card=>{

    observer.observe(card);

});