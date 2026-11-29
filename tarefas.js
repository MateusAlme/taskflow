// Adiciona uma tarefa nova na lista

const form = document.getElementById('form-tarefa');
const campo = document.getElementById('nova-tarefa');
const lista = document.getElementById('lista');
const botao = form.querySelector('.botao');
const aviso = document.getElementById('aviso');

const CHAVE = 'taskflow-tarefas';

// Lê o que está salvo. Se ainda não existe nada, devolve um array vazio
function carregar() {
  const salvo = JSON.parse(localStorage.getItem(CHAVE));
  return salvo || [];
}

// Guarda no localStorage as tarefas que estão na tela
function salvar() {
  const tarefas = [];

  lista.querySelectorAll('.tarefa').forEach(function (item) {
    tarefas.push({
      texto: item.querySelector('.texto').textContent,
      concluida: item.querySelector('input').checked
    });
  });

  localStorage.setItem(CHAVE, JSON.stringify(tarefas));
}

// Monta o <li> igual aos que já estão no HTML
function criarTarefa(texto, concluida) {
  const item = document.createElement('li');
  item.className = concluida ? 'tarefa concluida' : 'tarefa';

  const label = document.createElement('label');

  const caixa = document.createElement('input');
  caixa.type = 'checkbox';
  caixa.checked = concluida;

  const span = document.createElement('span');
  span.className = 'texto';
  span.textContent = texto;

  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = concluida ? 'Concluída' : 'Pendente';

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
    lista.append(criarTarefa(texto, false));
    salvar();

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

// Ao abrir a página, troca as tarefas de exemplo pelas que estavam salvas
const salvas = carregar();

if (salvas.length > 0) {
  lista.innerHTML = '';

  salvas.forEach(function (tarefa) {
    lista.append(criarTarefa(tarefa.texto, tarefa.concluida));
  });
}
