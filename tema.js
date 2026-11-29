// Alterna entre modo claro e escuro e lembra a escolha

const botaoTema = document.getElementById('botao-tema');
const CHAVE_TEMA = 'taskflow-tema';

function aplicarTema(tema) {
  const escuro = tema === 'escuro';

  document.body.classList.toggle('escuro', escuro);
  botaoTema.textContent = escuro ? 'Modo claro' : 'Modo escuro';
  botaoTema.setAttribute('aria-pressed', escuro);
}

botaoTema.addEventListener('click', function () {
  const novo = document.body.classList.contains('escuro') ? 'claro' : 'escuro';

  aplicarTema(novo);
  localStorage.setItem(CHAVE_TEMA, novo);
});

// Na primeira visita não tem nada salvo, então fica no claro
aplicarTema(localStorage.getItem(CHAVE_TEMA) || 'claro');
