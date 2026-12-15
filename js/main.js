// Cada link com data-mensagem abre o WhatsApp com o texto já escrito
document.querySelectorAll('[data-mensagem]').forEach((link) => {
  link.href += `?text=${encodeURIComponent(link.dataset.mensagem)}`;
});

// O botão fixo do celular some quando já existe outro botão principal na tela
const flutuante = document.querySelector('.flutuante');
const visiveis = new Set();

const vigia = new IntersectionObserver((entradas) => {
  entradas.forEach(({ target, isIntersecting }) => {
    isIntersecting ? visiveis.add(target) : visiveis.delete(target);
  });
  flutuante.classList.toggle('escondido', visiveis.size > 0);
});

document.querySelectorAll('#cta-hero, #contato, .rodape').forEach((el) => vigia.observe(el));
