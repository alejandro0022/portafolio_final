const botonTema = document.getElementById('boton-tema');

botonTema.addEventListener("click" , () => {
    document.body.classList.toggle("modo-claro");
})