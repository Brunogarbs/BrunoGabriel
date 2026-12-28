// ===== Menu no celular ===== //
const btnMobile = document.getElementById('btn-mobile');
const nav = document.getElementById('nav');

function abrirMenu(aberto) {
  nav.classList.toggle('active', aberto);
  btnMobile.setAttribute('aria-expanded', aberto);
}

btnMobile.addEventListener('click', () => abrirMenu(!nav.classList.contains('active')));
nav.addEventListener('click', e => {
  if (e.target.closest('a')) abrirMenu(false);
});

// ===== Tema claro e escuro ===== //
const btnTema = document.getElementById('btn-tema');

function aplicarTema(escuro) {
  document.body.classList.toggle('dark-mode', escuro);
  btnTema.setAttribute('aria-label', escuro ? 'Usar tema claro' : 'Usar tema escuro');
}

// O navegador pode bloquear o localStorage; nesse caso o tema só não fica guardado
let temaSalvo = null;
try { temaSalvo = localStorage.getItem('tema'); } catch { }
aplicarTema(temaSalvo ? temaSalvo === 'escuro' : matchMedia('(prefers-color-scheme: dark)').matches);

btnTema.addEventListener('click', () => {
  const escuro = !document.body.classList.contains('dark-mode');
  aplicarTema(escuro);
  try { localStorage.setItem('tema', escuro ? 'escuro' : 'claro'); } catch { }
});

// ===== Faço sistemas para: cada público mostra o projeto feito para ele ===== //
const hero = document.getElementById('para-quem');
const vitrineImg = document.getElementById('vitrine-img');
const vitrineNome = document.getElementById('vitrine-nome');
const vitrineLink = document.getElementById('vitrine-link');
const vitrineTexto = document.getElementById('vitrine-texto');
const publicos = document.querySelectorAll('.publicos button');

publicos.forEach(btn => {
  btn.addEventListener('click', () => {
    publicos.forEach(b => b.setAttribute('aria-pressed', b === btn));

    const { cor, capa, nome, link, texto } = btn.dataset;
    hero.style.setProperty('--cor', `var(--${cor})`);
    vitrineImg.src = `assets/projetos/capas/${capa}.jpg`;
    vitrineImg.alt = `Tela do projeto ${nome}`;
    vitrineNome.textContent = nome;
    vitrineLink.href = link;
    vitrineTexto.textContent = texto || 'Ver site';
  });
});

// ===== Filtros de projetos ===== //
const filters = document.querySelectorAll('.filter');
const grid = document.querySelector('.projetos-grid');
const projetos = document.querySelectorAll('.projeto');

filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', b === btn);
    });

    const cat = btn.dataset.cat;
    grid.classList.toggle('filtrado', cat !== 'all');

    projetos.forEach(projeto => {
      // Um projeto pode ter mais de uma categoria, separadas por "|"
      const match = cat === 'all' || projeto.dataset.cat.split('|').includes(cat);
      projeto.hidden = !match;
      if (!match) projeto.querySelector('video')?.pause();
    });
  });
});

// ===== Vídeos: os controles só aparecem depois do play ===== //
document.querySelectorAll('.projeto video').forEach(video => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'assistir';
  btn.innerHTML = '<i data-feather="play"></i>Assistir ao vídeo';
  video.controls = false;
  video.after(btn);

  btn.addEventListener('click', () => {
    btn.remove();
    video.controls = true;
    video.classList.add('tocando');
    video.focus();
    video.play();
  });
});

// Ícones (vêm de um CDN: se ele falhar, a página continua funcionando)
window.feather?.replace();
