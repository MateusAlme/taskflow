// Adiciona uma tarefa nova na lista

const form = document.getElementById('form-tarefa');
const campo = document.getElementById('nova-tarefa');
const lista = document.getElementById('lista');
const botao = form.querySelector('.botao');
const aviso = document.getElementById('aviso');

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

  const texto = campo.value.trim();

  // não deixa adicionar tarefa vazia
  if (texto === '') {
    aviso.textContent = 'Digite uma tarefa antes de adicionar.';
    campo.classList.add('invalido');
    campo.focus();
    return;
  }

  aviso.textContent = '';
  campo.classList.remove('invalido');

  // mostra o spinner por um instante antes de colocar na lista
  botao.disabled = true;
  botao.classList.add('carregando');

  setTimeout(function () {
    lista.append(criarTarefa(texto));

    botao.disabled = false;
    botao.classList.remove('carregando');
    campo.value = '';
    campo.focus();
  }, 600);
});

// some com o aviso quando a pessoa volta a digitar
campo.addEventListener('input', function () {
  aviso.textContent = '';
  campo.classList.remove('invalido');
});
