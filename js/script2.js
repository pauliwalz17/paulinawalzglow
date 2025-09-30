const boton = document.getElementById('boton');
const menu = document.getElementById('menu');
const menus = document.querySelector(".menus");
const cierre = document.getElementById('cierre');


boton.addEventListener('click', function() {
   menu.classList.toggle('menuvisible');
   boton.classList.toggle('menuvisible');
});

cierre.addEventListener('click', function() {
   menu.classList.toggle('menuvisible');
   boton.classList.toggle('menuvisible');
});


const titulos = document.querySelectorAll('.titulo');
const arriba = document.getElementById("arriba");
const abajo = document.getElementById("abajo");

titulos.forEach(titulo => {
  titulo.addEventListener('click', function() {
    const contenido = this.nextElementSibling;
    if (contenido.style.display === 'block') {
      contenido.style.display = 'none';
    } else {
      contenido.style.display = 'block';
    }
  });
});

