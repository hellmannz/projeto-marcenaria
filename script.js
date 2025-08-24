// ===== Loader =====
window.addEventListener('load', () => {
  document.getElementById('loading').style.display = 'none';
});

// ===== Texto digitando no Hero =====
const texto = "A equipe com os melhores profissionais em móveis planejados de Ponta Grossa";
const hero = document.querySelector('.hero h1');
let index = 0;

function digitar() {
  if(index < texto.length){
    hero.textContent += texto.charAt(index);
    index++;
    setTimeout(digitar, 80);
  }
}
digitar();

// ===== Lightbox da Galeria =====
const galeriaImgs = document.querySelectorAll('.galeria-container img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const caption = document.querySelector('.caption');
const closeBtn = document.querySelector('.close');

galeriaImgs.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
    caption.textContent = img.alt;
  });
});

closeBtn.addEventListener('click', () => lightbox.style.display = 'none');
lightbox.addEventListener('click', e => {
  if(e.target === lightbox) lightbox.style.display = 'none';
});

// ===== Botão Voltar ao Topo =====
const btnTopo = document.getElementById('topo');
window.addEventListener('scroll', () => {
  if(window.scrollY > 400) btnTopo.style.display = 'block';
  else btnTopo.style.display = 'none';
});

btnTopo.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Formulário Contato =====
document.getElementById('form-contato').addEventListener('submit', function(e){
  e.preventDefault();
  document.getElementById('form-feedback').textContent = "Solicitação recebida! Entraremos em contato em breve.";
  this.reset();
});

// ===== Funções de Acessibilidade =====
const contrasteBtn = document.getElementById('toggle-contraste');
const aumentarFonte = document.getElementById('aumentar-fonte');
const diminuirFonte = document.getElementById('diminuir-fonte');
const reduzirAnim = document.getElementById('reduzir-animacao');

contrasteBtn.addEventListener('click', () => document.body.classList.toggle('contraste'));

let fontSize = 16;
aumentarFonte.addEventListener('click', () => {
  fontSize += 1;
  document.body.style.fontSize = fontSize + "px";
});
diminuirFonte.addEventListener('click', () => {
  fontSize = fontSize > 12 ? fontSize - 1 : 12;
  document.body.style.fontSize = fontSize + "px";
});

reduzirAnim.addEventListener('click', () => document.body.classList.toggle('reduzir-animacao'));


// ===== Carrossel de Feedback =====
const carousel = document.querySelector(".feedback-carousel");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;
const totalCards = document.querySelectorAll(".feedback-card").length;



// Auto play a cada 5s
setInterval(() => {
  currentIndex = (currentIndex + 1) % totalCards;
  updateCarousel();
}, 5000);
