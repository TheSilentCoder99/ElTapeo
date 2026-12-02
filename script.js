
  const carroussel = document.querySelector('.carroussel');
  const fotos = document.querySelectorAll('.foto');
  const izquierda = document.querySelector('.flecha-izquierda');
  const derecha = document.querySelector('.flecha-derecha');
  let index = 0;

  function MostrarFotos(i) {
    if (i < 0){
        index = fotos.length - 1;
    }
    else if (i >= fotos.length){
        index = 0;

    } else{

        index = i;
    } 

    carroussel.style.transform = `translateX(-${index * 100}%)`;
  }

  izquierda.addEventListener('click', () => MostrarFotos(index - 1));

  derecha.addEventListener('click', () => MostrarFotos(index + 1));

  const botonSubir = document.querySelector('.boton-texto-arriba');

  function actualizarVisibilidadBotonSubir() {
    const haLlegadoAlFinal =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    botonSubir.classList.toggle('visible', haLlegadoAlFinal);
  }

  window.addEventListener('scroll', actualizarVisibilidadBotonSubir, { passive: true });
  window.addEventListener('resize', actualizarVisibilidadBotonSubir);
  actualizarVisibilidadBotonSubir();

  // ventana modalglovo
  function cerrarModal() {
  const modal = document.getElementById('avisoModal');
  modal.style.display = 'none';
  ocultarFondoModalSiEsNecesario();
}

// ventana modal uber eats
  function cerrarUber() {
  const modal = document.getElementById('avisoUber');
  modal.style.display = 'none';
  ocultarFondoModalSiEsNecesario();
}

function ocultarFondoModalSiEsNecesario() {
  const modales = document.querySelectorAll('#avisosModales .modal');
  if ([...modales].every(modal => modal.style.display === 'none')) {
    document.getElementById('avisosModales').style.display = 'none';
  }
}


