// ===== Menu mobile =====
const btnMobile = document.getElementById('btn-mobile');
const nav = document.getElementById('nav');

btnMobile.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// ====== Scroll ===== //
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ===== Efeito Digitação ===== //
const texto = `Oi, eu sou o Bruno Gabriel e sou apaixonado por tecnologia e inovação. 
Formado em Engenharia da Computação, atuo como desenvolvedor Full Stack, unindo o melhor do front-end e back-end 
para criar soluções práticas e elegantes para web e mobile. 
Adoro transformar ideias em produtos digitais que fazem a diferença no dia a dia das pessoas — e estou sempre buscando aprender e me desafiar com novas tecnologias.`;

const elemento = document.querySelector('.sobre-grid p');
elemento.textContent = '';
elemento.classList.add('typing');

let i = 0;
function digitar() {
  if (i < texto.length) {
    elemento.textContent += texto.charAt(i);
    i++;
    setTimeout(digitar, 40);
  } else {
    elemento.classList.remove('typing');
  }
}

digitar();


// ===== Filtros de projetos ===== //
const filters = document.querySelectorAll('.filter');
const projetos = document.querySelectorAll('.projeto');

filters.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    btn.classList.add('active');

    const cat = btn.dataset.cat;

    projetos.forEach(projeto => {
      // Um projeto pode ter mais de uma categoria, separadas por "|"
      const match = cat === 'all' || projeto.dataset.cat.split('|').includes(cat);
      projeto.hidden = !match;
      if (!match) projeto.querySelector('video')?.pause();
    });
  });
});

// ===== Dark Mode ===== //
function toggleDarkMode(event) {
  event.preventDefault(); // impede o scroll imediato para #home
  document.body.classList.toggle('dark-mode');

  // scroll suave manual para #home
  const homeSection = document.querySelector('#home');
  if (homeSection) {
    homeSection.scrollIntoView({ behavior: 'smooth' });
  }
}





