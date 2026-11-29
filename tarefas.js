// Adiciona uma tarefa nova na lista

const form = document.getElementById('form-tarefa');
const campo = document.getElementById('nova-tarefa');
const lista = document.getElementById('lista');

// Monta o <li> igual aos que já estão no HTML
function criarTarefa(texto) {
  const item = document.createElement('li');
  item.className = 'tarefa';

  const label = document.createElement('label');

  const caixa = document.createElement('input');
  caixa.type = 'checkbox';

  const span = document.createElement('span');
  span.className = 'texto';
  span.textContent = texto;

  // toda tarefa nova começa como pendente
  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = 'Pendente';

  label.append(caixa, span);
  item.append(label, badge);

  return item;
}

form.addEventListener('submit', function (evento) {
  evento.preventDefault();

  lista.append(criarTarefa(campo.value));

  campo.value = '';
  campo.focus();
});
