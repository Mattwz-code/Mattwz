// Pantalla de carga
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.querySelector(".loading");
        if (loader) {
            loader.style.display = "none";
        }
    }, 2000);
});

// Aparición al hacer scroll
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = ".8s";
    observer.observe(card);
});

// Efecto parallax
window.addEventListener("scroll", () => {
    const bg = document.querySelector(".background");
    if (bg) {
        bg.style.transform = `translateY(${window.scrollY * 0.2}px) scale(1.05)`;
    }
});

// Visor de imágenes
document.querySelectorAll(".gallery img").forEach(img => {

    img.addEventListener("click", () => {

        const visor = document.createElement("div");

        visor.style.position = "fixed";
        visor.style.top = "0";
        visor.style.left = "0";
        visor.style.width = "100%";
        visor.style.height = "100%";
        visor.style.background = "rgba(0,0,0,.9)";
        visor.style.display = "flex";
        visor.style.justifyContent = "center";
        visor.style.alignItems = "center";
        visor.style.zIndex = "99999";

        const imagen = document.createElement("img");

        imagen.src = img.src;
        imagen.style.maxWidth = "90%";
        imagen.style.maxHeight = "90%";
        imagen.style.borderRadius = "20px";
        imagen.style.boxShadow = "0 0 40px rgba(255,255,255,.3)";

        visor.appendChild(imagen);

        visor.onclick = () => visor.remove();

        document.body.appendChild(visor);

    });

});

// Cartas
document.querySelectorAll(".letter").forEach(letter => {

    letter.addEventListener("click", () => {

        alert("Aquí podrás colocar el texto de tus cartas ❤️");

    });

});

// Título dinámico
const titulos = [
    "Matt 🖤",
    "Welcome...",
    "Matt"
];

let i = 0;

setInterval(() => {

    document.title = titulos[i];

    i++;

    if (i >= titulos.length) i = 0;

}, 2500);

// Movimiento suave de la foto
const foto = document.querySelector(".profile img");

let angle = 0;

setInterval(() => {

    if (foto) {

        angle += 0.05;

        foto.style.transform =
            `translateY(${Math.sin(angle) * 8}px)`;

    }

}, 20);