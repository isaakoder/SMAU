function initializeCarousel() {
  // 1. Obtener referencias a los elementos del HTML
  const container = document.querySelector('.carousel-container');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const slideImage = document.getElementById('carouselSlideImage');
  const slideDate = document.getElementById('carouselDate');
  const slideDescription = document.getElementById('carouselDescription');
  const dotsContainer = document.getElementById('progressDots');

  // 2. Obtener los datos y limpiar dots
  const slides = appData.imagenes_carrusel;
  dotsContainer.innerHTML = '';
  appState.carouselAutoPlay = true; // El autoplay empieza activado

  // 3. Función para actualizar la diapositiva
  const updateSlide = (index) => {
    const currentSlide = slides[index];
    slideImage.src = currentSlide.imagen;
    slideDate.textContent = currentSlide.fecha;
    slideDescription.textContent = currentSlide.descripcion;
    document.querySelectorAll('.progress-dot').forEach((dot, dotIndex) => {
      dot.classList.toggle('active', dotIndex === index);
    });
    appState.currentCarouselIndex = index;
  };

  // 4. Crear los puntos de progreso
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.classList.add('progress-dot');
    dot.addEventListener('click', () => updateSlide(index));
    dotsContainer.appendChild(dot);
  });

  // 5. Funciones para navegar y controlar el autoplay
  const goToNextSlide = () => {
    let newIndex = appState.currentCarouselIndex + 1;
    if (newIndex >= slides.length) newIndex = 0;
    updateSlide(newIndex);
  };

  const startAutoplay = () => {
    if (appState.carouselInterval) clearInterval(appState.carouselInterval); // Limpiar anterior
    // Un delay "no tan exagerado", 4 segundos
    appState.carouselInterval = setInterval(goToNextSlide, 2500); 
    playPauseBtn.textContent = '⏸️ Pausar';
    appState.carouselAutoPlay = true;
  };

  const stopAutoplay = () => {
    clearInterval(appState.carouselInterval);
    appState.carouselInterval = null;
    playPauseBtn.textContent = '⏯️ Reproducir';
    appState.carouselAutoPlay = false;
  };

  // 6. Configurar los botones
  nextBtn.addEventListener('click', () => {
    goToNextSlide();
    stopAutoplay(); // Detener autoplay si el usuario interviene
  });

  prevBtn.addEventListener('click', () => {
    let newIndex = appState.currentCarouselIndex - 1;
    if (newIndex < 0) newIndex = slides.length - 1;
    updateSlide(newIndex);
    stopAutoplay(); // Detener autoplay si el usuario interviene
  });

  playPauseBtn.addEventListener('click', () => {
    if (appState.carouselAutoPlay) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });

  // Pausar al pasar el ratón por encima para mejor experiencia de usuario
  container.addEventListener('mouseenter', () => appState.carouselAutoPlay && clearInterval(appState.carouselInterval));
  container.addEventListener('mouseleave', () => appState.carouselAutoPlay && startAutoplay());

  // 7. Mostrar la primera diapositiva e iniciar autoplay
  updateSlide(0);
  startAutoplay();
}