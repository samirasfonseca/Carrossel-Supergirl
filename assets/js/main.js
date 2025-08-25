const slides = document.querySelectorAll('.slide');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let current = 0;
let slideInterval = setInterval(nextSlide, 3000); // Muda automaticamente a cada 3s

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) slide.classList.add('active');
  });
}

// Avança para o próximo slide
function nextSlide() {
  current = (current + 1) % slides.length;
  showSlide(current);
}

// Volta para o slide anterior
function prevSlide() {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
}

// Botões manuais
prev.addEventListener('click', () => {
  prevSlide();
  resetInterval();
});

next.addEventListener('click', () => {
  nextSlide();
  resetInterval();
});

// Reseta o intervalo quando o usuário clica nos botões
function resetInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 3000);
}

// Inicializa o slide
showSlide(current);
