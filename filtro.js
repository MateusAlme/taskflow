// Filtro por status: Todas, Pendentes e Concluídas

const listaTarefas = document.getElementById('lista');
const botoesFiltro = document.querySelectorAll('.filtro');

// O filtro escolhido fica no data-filtro da lista
// e o CSS esconde o que não deve aparecer
botoesFiltro.forEach(function (botao) {
  botao.addEventListener('click', function () {
    listaTarefas.dataset.filtro = botao.dataset.filtro;

    botoesFiltro.forEach(function (outro) {
      const ativo = outro === botao;
      outro.classList.toggle('ativo', ativo);
      outro.setAttribute('aria-pressed', ativo);
    });
  });
});

// Ao marcar ou desmarcar, troca a classe e o texto do badge
listaTarefas.addEventListener('change', function (evento) {
  const item = evento.target.closest('.tarefa');
  const feita = evento.target.checked;

  item.classList.toggle('concluida', feita);
  item.querySelector('.badge').textContent = feita ? 'Concluída' : 'Pendente';

  salvar();
});
