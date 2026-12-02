
function mudarIdioma(idioma) {
    
    var elementos = document.querySelectorAll("[data-pt]");
    for (var i = 0; i < elementos.length; i++) {
        elementos[i].textContent = elementos[i].getAttribute("data-" + idioma);
    }
    document.documentElement.lang = idioma;
}
document.getElementById("ano").textContent = new Date().getFullYear();
