const listaInformacoes = [
  "Herbert",
  "Vinícius Candido",
  "Vinicius",
  "Gustavo",
  "Tiago",
  "Paulo",
  "Adenilson",
  "Thomas",
  "Leonardo",
  "Kaynã",
  "Stenfer",
  "Marcos",
  "Rafael",
  "Gabriel",
  "Matheus",
  "Breno",
  "Joao",
];

let participantesExibidos = false;
let participantesFiltrados = [...listaInformacoes];

function buscarParticipante() {
  const searchTerm = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();
  const retorno = document.getElementById("retorno");

  if (!participantesExibidos) {
    // Se a lista não está exibida, exibe primeiro
    listarParagrafos();
    // Aguarda um pouco para a lista ser renderizada
    setTimeout(() => buscarParticipante(), 500);
    return;
  }

  if (searchTerm === "") {
    // Se não há termo de busca, mostra todos
    participantesFiltrados = [...listaInformacoes];
    atualizarListaParticipantes();
    return;
  }

  // Filtra participantes que contêm o termo de busca
  participantesFiltrados = listaInformacoes.filter((participante) =>
    participante.toLowerCase().includes(searchTerm)
  );

  atualizarListaParticipantes(searchTerm);
}

function atualizarListaParticipantes(highlightTerm = "") {
  const retorno = document.getElementById("retorno");

  // Limpa o conteúdo anterior
  retorno.innerHTML = "";
  retorno.classList.add("has-content");

  if (participantesFiltrados.length === 0) {
    // Nenhum resultado encontrado
    retorno.innerHTML = `
      <div class="search-no-results">
        <span class="emoji">🔍</span>
        <p>Nenhum participante encontrado!</p>
        <p style="font-size: 0.9em; color: #999;">Tente buscar por outro nome</p>
      </div>
    `;
    return;
  }

  // Cria contador de participantes filtrados
  const counter = document.createElement("div");
  counter.className = "participant-counter";
  const totalText =
    participantesFiltrados.length === listaInformacoes.length
      ? `📊 Total de Participantes: ${participantesFiltrados.length}`
      : `🔍 Encontrados: ${participantesFiltrados.length} de ${listaInformacoes.length}`;
  counter.innerHTML = totalText;
  retorno.appendChild(counter);

  // Adiciona cada participante filtrado
  participantesFiltrados.forEach((participante, index) => {
    setTimeout(() => {
      const participantCard = document.createElement("div");
      participantCard.className = "participant-card";
      if (highlightTerm) {
        participantCard.classList.add("search-match");
      }
      participantCard.style.animationDelay = `${index * 0.05}s`;

      // Destaca o termo de busca no nome
      let displayName = participante;
      if (highlightTerm) {
        const regex = new RegExp(`(${highlightTerm})`, "gi");
        displayName = participante.replace(
          regex,
          '<span class="search-highlight">$1</span>'
        );
      }

      // Encontra o índice original do participante
      const originalIndex = listaInformacoes.indexOf(participante);

      participantCard.innerHTML = `
        <p class="participant-name">👤 ${displayName}</p>
        <span class="participant-number">${originalIndex + 1}</span>
      `;

      retorno.appendChild(participantCard);
    }, index * 100);
  });
}

function limparBusca() {
  const searchInput = document.getElementById("searchInput");
  searchInput.value = "";
  searchInput.focus();

  if (participantesExibidos) {
    participantesFiltrados = [...listaInformacoes];
    atualizarListaParticipantes();
  }
}

function listarParagrafos() {
  const retorno = document.getElementById("retorno");

  // Se já estão exibidos, não faz nada
  if (participantesExibidos) {
    return;
  }

  participantesExibidos = true;
  participantesFiltrados = [...listaInformacoes];

  // Usa a função de atualização
  atualizarListaParticipantes();

  // Atualiza o botão
  const btnPrimary = document.querySelector(".btn-primary");
  btnPrimary.innerHTML =
    '<span class="btn-icon">✅</span>Participantes Exibidos';
  btnPrimary.style.background = "linear-gradient(45deg, #28a745, #20c997)";
}

function limparLista() {
  const retorno = document.getElementById("retorno");
  const searchInput = document.getElementById("searchInput");

  if (!participantesExibidos) {
    // Se não há nada para limpar, mostra mensagem
    retorno.innerHTML =
      '<div class="empty-state">🤷‍♂️ Não há participantes para limpar!</div>';
    setTimeout(() => {
      retorno.innerHTML =
        '<div class="empty-state">📝 Clique em "Mostrar Participantes" para ver a lista</div>';
    }, 2000);
    return;
  }

  // Limpa também o campo de busca
  searchInput.value = "";

  // Animação de saída
  const cards = retorno.querySelectorAll(".participant-card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.style.animation = "slideOut 0.3s ease forwards";
    }, index * 50);
  });

  // Remove conteúdo após animação
  setTimeout(() => {
    retorno.innerHTML =
      '<div class="empty-state">✨ Lista limpa! Clique em "Mostrar Participantes" para ver novamente</div>';
    retorno.classList.remove("has-content");
    participantesExibidos = false;
    participantesFiltrados = [...listaInformacoes];

    // Restaura o botão original
    const btnPrimary = document.querySelector(".btn-primary");
    btnPrimary.innerHTML =
      '<span class="btn-icon">👥</span>Mostrar Participantes';
    btnPrimary.style.background = "linear-gradient(45deg, #667eea, #764ba2)";
  }, cards.length * 50 + 300);
}

// Adiciona animação de saída ao CSS dinamicamente
const style = document.createElement("style");
style.textContent = `
  @keyframes slideOut {
    to {
      opacity: 0;
      transform: translateX(-100px);
    }
  }
`;
document.head.appendChild(style);

// Inicializa a página com mensagem de boas-vindas
document.addEventListener("DOMContentLoaded", function () {
  const retorno = document.getElementById("retorno");
  retorno.innerHTML =
    '<div class="empty-state">🎯 Bem-vindo! Clique em "Mostrar Participantes" para ver a lista completa</div>';
});
