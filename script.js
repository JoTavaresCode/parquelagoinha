/* =========================================
   PARQUE CEARC CJ — SCRIPT.JS
   =========================================
   O que este arquivo faz:
   1. Controla a navegação (header ao rolar, menu mobile)
   2. Carrega dados do localStorage (gerenciados pelo admin)
   3. Renderiza posts do Instagram e vídeos do YouTube
   4. Renderiza as trilhas
   5. Controla as abas (Instagram / YouTube)
   6. Controla o formulário de reserva
   7. Controla o modal de trilha
   ========================================= */

// ============================================================
// 1. DADOS PADRÃO (usados se o admin ainda não cadastrou nada)
// ============================================================

const DADOS_PADRAO = {
  // Posts do Instagram
  instagramPosts: [
    {
      id: 1,
      emoji: "🦜",
      cor: "#C8E6B0",
      legenda: "Avistamento raro de arara-azul no setor norte! 🌿",
      data: "Há 2 dias",
      curtidas: "1.2k",
      comentarios: "48"
    },
    {
      id: 2,
      emoji: "🌅",
      cor: "#FFE0B2",
      legenda: "Nascer do sol na Trilha do Mirante — espetacular!",
      data: "Há 4 dias",
      curtidas: "2.8k",
      comentarios: "102"
    },
    {
      id: 3,
      emoji: "🍃",
      cor: "#DCEDC8",
      legenda: "A flora do parque em plena floração nessa época do ano 🌺",
      data: "Há 1 semana",
      curtidas: "987",
      comentarios: "34"
    },
    {
      id: 4,
      emoji: "🦋",
      cor: "#F3E5F5",
      legenda: "Expedição de borboletas com o grupo de pesquisadores da USP",
      data: "Há 1 semana",
      curtidas: "756",
      comentarios: "29"
    },
    {
      id: 5,
      emoji: "🌊",
      cor: "#B3E5FC",
      legenda: "Cachoeira do Véu da Noiva — sua visita mais inesquecível!",
      data: "Há 10 dias",
      curtidas: "3.1k",
      comentarios: "167"
    },
    {
      id: 6,
      emoji: "🏕️",
      cor: "#D7CCC8",
      legenda: "Área de camping na área sul está reaberta para reservas! ⛺",
      data: "Há 2 semanas",
      curtidas: "542",
      comentarios: "88"
    }
  ],

  // Vídeos do YouTube
  ytVideos: [
    {
      id: 1,
      emoji: "🎥",
      cor: "#E8F5E9",
      titulo: "Trilha do Mirante — Guia Completo 4K | CEARC",
      views: "24 mil visualizações",
      data: "Há 3 dias",
      duracao: "18:45",
      link: "https://youtube.com"
    },
    {
      id: 2,
      emoji: "🦉",
      cor: "#FFF8E1",
      titulo: "Fauna Noturna: O que viver no Parque depois do pôr do sol",
      views: "12 mil visualizações",
      data: "Há 1 semana",
      duracao: "22:10",
      link: "https://youtube.com"
    },
    {
      id: 3,
      emoji: "🌿",
      cor: "#E0F2F1",
      titulo: "Próximos Eventos — Março e Abril 2025 | Programação Completa",
      views: "8.7 mil visualizações",
      data: "Há 2 semanas",
      duracao: "9:30",
      link: "https://youtube.com"
    }
  ],

  // Trilhas
  trilhas: [
    {
      id: 1,
      nome: "Trilha da Cachoeira",
      emoji: "💧",
      cor: "#B3E5FC",
      nivel: "facil",
      nivelLabel: "Fácil",
      duracao: "2h",
      distancia: "4 km",
      descricao: "Caminhada suave por entre a mata ciliar até a linda Cachoeira do Véu da Noiva. Ideal para famílias.",
      detalhes: "Trilha bem sinalizada e de fácil acesso, com deck de observação na cachoeira. Água potável disponível no ponto de partida. Traga repelente e protetor solar.",
      desnivel: "80m",
      recomendacoes: "Tênis confortável, água (1L), protetor solar, repelente"
    },
    {
      id: 2,
      nome: "Trilha do Mirante",
      emoji: "🏔️",
      cor: "#FFE0B2",
      nivel: "moderada",
      nivelLabel: "Moderada",
      duracao: "4h",
      distancia: "9 km",
      descricao: "Vista panorâmica incrível do vale e das montanhas. Um dos percursos mais fotografados do parque.",
      detalhes: "Trilha com trechos de subida íngreme nos últimos 2km. O mirante oferece visibilidade de até 50km em dias claros. Saída às 8h para aproveitar a luz da manhã.",
      desnivel: "320m",
      recomendacoes: "Tênis de trilha, bastões, 2L de água, lanche, protetor solar"
    },
    {
      id: 3,
      nome: "Trilha Serrana",
      emoji: "⛰️",
      cor: "#FFCCBC",
      nivel: "dificil",
      nivelLabel: "Difícil",
      duracao: "7h",
      distancia: "18 km",
      descricao: "A trilha mais desafiadora do parque. Percorre cristas e formações rochosas únicas da Serra.",
      detalhes: "Exclusiva para visitantes com experiência em trilhas. Exige boa condição física. O percurso inclui escala em rocha auxiliada por cordas fixas. Grupo máximo: 8 pessoas.",
      desnivel: "680m",
      recomendacoes: "Bota de trilha, 3L de água, kit de primeiros socorros, lanche reforçado"
    },
    {
      id: 4,
      nome: "Trilha Noturna",
      emoji: "🌙",
      cor: "#E8EAF6",
      nivel: "moderada",
      nivelLabel: "Moderada",
      duracao: "3h",
      distancia: "6 km",
      descricao: "Experiência única com observação de fauna noturna, vaga-lumes e astronomia. Saída às 18h30.",
      detalhes: "Lanterna fornecida pelo parque. Experiência de tirar o fôlego com os sons e luzes da mata à noite. Guia especializado em fauna noturna. Vagas muito limitadas.",
      desnivel: "120m",
      recomendacoes: "Calça comprida, casaco, repelente, calçado fechado"
    }
  ],

  // Textos editáveis
  aviso: "🌱 Temporada de trilhas noturnas abertas — Reserve com antecedência!",
  horarios: "Terça a domingo: 7h às 17h\nSegunda-feira: fechado para manutenção",
  sobreTexto: "O CEARC - Centro de Educação Ambiental Roberto Civita é um espaço voltado à conscientização e preservação do meio ambiente, localizado no Parque da Lagoinha, em Campos do Jordão (CJ), SP.",
  endereco: "Parque da Lagoinha — Campos do Jordão, SP",
  telefone: "(12) 3456-7890",
  email: "contato@cearc.com.br"
};

// ============================================================
// 2. CARREGA DADOS (do admin ou usa o padrão)
// ============================================================

function carregarDados() {
  try {
    const salvo = localStorage.getItem('parque_dados');
    if (salvo) {
      return { ...DADOS_PADRAO, ...JSON.parse(salvo) };
    }
  } catch (e) {
    console.warn('Erro ao carregar dados do admin:', e);
  }
  return DADOS_PADRAO;
}

const dados = carregarDados();

// ============================================================
// 3. HEADER — SCROLL E MENU MOBILE
// ============================================================

const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// Adiciona classe 'scrolled' ao header ao rolar
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Menu hambúrguer (mobile)
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Fecha menu ao clicar num link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ============================================================
// 4. RENDERIZA POSTS DO INSTAGRAM
// ============================================================

function renderizarInstagram() {
  const grid = document.getElementById('instaGrid');
  if (!grid) return;

  const posts = dados.instagramPosts || [];

  if (posts.length === 0) {
    grid.innerHTML = '<p style="color:#999;text-align:center;grid-column:1/-1;">Nenhum post cadastrado ainda. Adicione no painel admin!</p>';
    return;
  }

  grid.innerHTML = posts.map(post => `
    <div class="insta-card" onclick="abrirLinkInsta()">
      <div class="insta-card-media" style="background:${post.cor || '#C8E6B0'}">
        <span class="insta-placeholder">${post.emoji || '🌿'}</span>
        <span class="insta-tag">Instagram</span>
      </div>
      <div class="insta-card-body">
        <p class="insta-texto">${post.legenda || ''}</p>
        <div class="insta-card-meta">
          <span>❤️ ${post.curtidas || '0'}</span>
          <span>💬 ${post.comentarios || '0'}</span>
          <span>${post.data || ''}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function abrirLinkInsta() {
  window.open('https://instagram.com/cearc.parque.da.lagoinha/', '_blank');
}

// ============================================================
// 5. RENDERIZA VÍDEOS DO YOUTUBE
// ============================================================

function renderizarYoutube() {
  const grid = document.getElementById('ytGrid');
  if (!grid) return;

  const videos = dados.ytVideos || [];

  if (videos.length === 0) {
    grid.innerHTML = '<p style="color:#999;text-align:center;grid-column:1/-1;">Nenhum vídeo cadastrado ainda. Adicione no painel admin!</p>';
    return;
  }

  grid.innerHTML = videos.map(video => `
    <div class="yt-card">
      <div class="yt-thumb" style="background:${video.cor || '#E8F5E9'}" onclick="window.open('${video.link || 'https://youtube.com'}','_blank')">
        <span class="yt-placeholder">${video.emoji || '🎥'}</span>
        <div class="yt-play">
          <i class="fa-solid fa-play"></i>
        </div>
        <span class="yt-duration">${video.duracao || ''}</span>
      </div>
      <div class="yt-info">
        <h4>${video.titulo || 'Vídeo sem título'}</h4>
        <div class="yt-meta">
          <span>▶ ${video.views || '0 views'}</span>
          <span>${video.data || ''}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ============================================================
// 6. RENDERIZA TRILHAS
// ============================================================

function renderizarTrilhas() {
  const grid = document.getElementById('trilhasGrid');
  if (!grid) return;

  const trilhas = dados.trilhas || [];

  grid.innerHTML = trilhas.map(trilha => `
    <div class="trilha-card" onclick="abrirModalTrilha(${trilha.id})">
      <div class="trilha-img" style="background:${trilha.cor || '#C8E6B0'}">
        <span style="font-size:3.5rem">${trilha.emoji || '🌲'}</span>
        <span class="trilha-nivel nivel-${trilha.nivel || 'facil'}">${trilha.nivelLabel || 'Fácil'}</span>
      </div>
      <div class="trilha-body">
        <h3>${trilha.nome || 'Trilha'}</h3>
        <p>${trilha.descricao || ''}</p>
        <div class="trilha-meta">
          <span><i class="fa-regular fa-clock"></i> ${trilha.duracao || '-'}</span>
          <span><i class="fa-solid fa-route"></i> ${trilha.distancia || '-'}</span>
          <span><i class="fa-solid fa-arrow-trend-up"></i> ${trilha.desnivel || '-'}</span>
        </div>
        <button class="btn-trilha">Ver detalhes &rarr;</button>
      </div>
    </div>
  `).join('');
}

// Preenche o select de trilhas do formulário de reserva
// com as trilhas cadastradas (admin ou padrão)
function renderizarOpcoesTrilhas() {
  const select = document.getElementById('trilha');
  if (!select) return;

  const trilhas = dados.trilhas || [];
  select.innerHTML = '<option value="">Selecione uma trilha</option>' +
    trilhas.map(t =>
      `<option value="${t.nome}">${t.nome} — ${t.nivelLabel || ''} (${t.duracao || ''})</option>`
    ).join('');
}

// ============================================================
// 7. MODAL DE TRILHA
// ============================================================

function abrirModalTrilha(id) {
  const trilha = (dados.trilhas || []).find(t => t.id === id);
  if (!trilha) return;

  const conteudo = document.getElementById('modalContent');
  conteudo.innerHTML = `
    <div class="modal-trilha-header">
      <div style="font-size:3rem;margin-bottom:8px">${trilha.emoji || '🌲'}</div>
      <h3>${trilha.nome}</h3>
      <span class="trilha-nivel nivel-${trilha.nivel}">${trilha.nivelLabel}</span>
    </div>
    <p style="color:#666;margin:16px 0">${trilha.detalhes || trilha.descricao}</p>
    <div class="modal-trilha-info">
      <div class="modal-info-item">
        <strong>Duração</strong>
        <span>${trilha.duracao}</span>
      </div>
      <div class="modal-info-item">
        <strong>Distância</strong>
        <span>${trilha.distancia}</span>
      </div>
      <div class="modal-info-item">
        <strong>Desnível</strong>
        <span>${trilha.desnivel}</span>
      </div>
      <div class="modal-info-item">
        <strong>Nível</strong>
        <span>${trilha.nivelLabel}</span>
      </div>
    </div>
    <div style="background:#EDF5E1;border-radius:10px;padding:16px;margin-bottom:20px">
      <strong style="font-size:0.82rem;text-transform:uppercase;letter-spacing:1px;color:#4A7C2F">O que levar</strong>
      <p style="font-size:0.88rem;color:#555;margin-top:6px">${trilha.recomendacoes}</p>
    </div>
    <a href="#reserva" onclick="reservarTrilha('${(trilha.nome || '').replace(/'/g, "\\'")}')" class="btn btn-primary" style="width:100%;justify-content:center;">
      <i class="fa-solid fa-leaf"></i> Reservar esta trilha
    </a>
  `;

  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

// Fecha o modal e já deixa a trilha escolhida no formulário
function reservarTrilha(nomeTrilha) {
  closeModal();
  const select = document.getElementById('trilha');
  if (select && nomeTrilha) select.value = nomeTrilha;
}

// Abre o modal com os termos de visitação
function abrirTermos() {
  const conteudo = document.getElementById('modalContent');
  conteudo.innerHTML = `
    <div class="modal-trilha-header">
      <div style="font-size:3rem;margin-bottom:8px">📋</div>
      <h3>Termos de Visitação</h3>
    </div>
    <div style="color:#555;font-size:0.9rem;line-height:1.8;margin-top:16px">
      <p style="margin-bottom:12px"><strong>1.</strong> Todas as trilhas devem ser percorridas com acompanhamento de guia credenciado pelo parque.</p>
      <p style="margin-bottom:12px"><strong>2.</strong> É proibido alimentar, tocar ou perseguir animais silvestres.</p>
      <p style="margin-bottom:12px"><strong>3.</strong> Não é permitido retirar plantas, flores, sementes ou qualquer elemento natural do parque.</p>
      <p style="margin-bottom:12px"><strong>4.</strong> Todo lixo produzido durante a visita deve ser levado de volta pelo visitante.</p>
      <p style="margin-bottom:12px"><strong>5.</strong> Crianças menores de 12 anos devem estar acompanhadas por um responsável.</p>
      <p style="margin-bottom:12px"><strong>6.</strong> O cancelamento da reserva é gratuito até 48 horas antes da visita.</p>
      <p style="margin-bottom:12px"><strong>7.</strong> Em caso de chuva forte, as trilhas podem ser canceladas por segurança — a reserva será remarcada sem custo.</p>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('open');
}

// Liga os links de termos ao modal
document.querySelectorAll('.link-termos').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    abrirTermos();
  });
});

// Fecha modal ao clicar fora
document.getElementById('modalOverlay').addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});

// Fecha modal com ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ============================================================
// 8. ABAS (Instagram / YouTube)
// ============================================================

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove ativo de todos
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

    // Ativa o clicado
    btn.classList.add('active');
    const tabId = btn.dataset.tab;
    document.getElementById('tab-' + tabId).classList.add('active');
  });
});

// ============================================================
// 9. FORMULÁRIO DE RESERVA
// ============================================================

// Define data mínima como amanhã
const inputData = document.getElementById('data');
if (inputData) {
  const amanha = new Date();
  amanha.setDate(amanha.getDate() + 1);
  inputData.min = amanha.toISOString().split('T')[0];
}

// Máscara de telefone
const inputTel = document.getElementById('telefone');
if (inputTel) {
  inputTel.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '');
    if (v.length > 11) v = v.slice(0, 11);
    if (v.length > 6) {
      v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
    } else if (v.length > 2) {
      v = `(${v.slice(0,2)}) ${v.slice(2)}`;
    } else if (v.length > 0) {
      v = `(${v}`;
    }
    this.value = v;
  });
}

// E-mail que recebe as reservas (via FormSubmit.co — gratuito).
// Na PRIMEIRA reserva enviada, o FormSubmit manda um e-mail de
// confirmação para este endereço; é preciso clicar no link para ativar.
const EMAIL_RESERVAS = 'josiellitavares2021@gmail.com';

// Submissão do formulário
document.getElementById('reservaForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();

  // Salva reserva no localStorage (o admin consegue ver)
  const reservas = JSON.parse(localStorage.getItem('parque_reservas') || '[]');
  const novaReserva = {
    id: Date.now(),
    nome,
    email:        document.getElementById('email').value,
    telefone:     document.getElementById('telefone').value,
    data:         document.getElementById('data').value,
    pessoas:      document.getElementById('pessoas').value,
    trilha:       document.getElementById('trilha').value,
    observacoes:  document.getElementById('observacoes').value,
    status:       'pendente',
    criadoEm:     new Date().toLocaleString('pt-BR')
  };
  reservas.push(novaReserva);
  localStorage.setItem('parque_reservas', JSON.stringify(reservas));

  // Envia a reserva por e-mail para o parque (não trava o site se falhar)
  fetch('https://formsubmit.co/ajax/' + EMAIL_RESERVAS, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      _subject: '🌿 Nova reserva: ' + nome + ' — ' + novaReserva.trilha,
      _template: 'table',
      'Nome': nome,
      'E-mail do visitante': novaReserva.email,
      'Telefone': novaReserva.telefone,
      'Data da visita': novaReserva.data,
      'Numero de pessoas': novaReserva.pessoas,
      'Trilha': novaReserva.trilha,
      'Observacoes': novaReserva.observacoes || '—'
    })
  })
    .then(r => r.json())
    .then(resp => console.log('E-mail da reserva enviado:', resp))
    .catch(err => console.warn('Falha ao enviar e-mail da reserva:', err));

  // Mostra mensagem de sucesso
  document.getElementById('nomeConfirm').textContent = nome;
  document.getElementById('reservaForm').style.display = 'none';
  document.getElementById('reservaSucesso').style.display = 'block';
});

// Reseta o formulário
function resetForm() {
  document.getElementById('reservaForm').reset();
  document.getElementById('reservaForm').style.display = 'block';
  document.getElementById('reservaSucesso').style.display = 'none';
}

// ============================================================
// 10. CARREGA TEXTOS DINÂMICOS DO ADMIN
// ============================================================

function carregarTextos() {
  // Aviso
  const avisoEl = document.getElementById('avisoTexto');
  if (avisoEl && dados.aviso) avisoEl.textContent = dados.aviso;

  // Horários
  const horariosEl = document.getElementById('horariosTexto');
  if (horariosEl && dados.horarios) horariosEl.innerHTML = dados.horarios.replace(/\n/g, '<br>');

  // Sobre
  const sobreEl = document.getElementById('sobreTexto');
  if (sobreEl && dados.sobreTexto) sobreEl.textContent = dados.sobreTexto;

  // Contato
  const endEl = document.getElementById('enderecoTexto');
  if (endEl && dados.endereco) endEl.textContent = dados.endereco;

  const telEl = document.getElementById('telefoneTexto');
  if (telEl && dados.telefone) telEl.textContent = dados.telefone;

  const emailEl = document.getElementById('emailTexto');
  if (emailEl && dados.email) emailEl.textContent = dados.email;
}

// ============================================================
// 11. ANIMAÇÃO AO ROLAR (Intersection Observer)
// ============================================================

// Adiciona classe 'animado' aos elementos quando entram na tela
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visivel');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// Observa cards e seções
document.querySelectorAll('.sobre-card, .trilha-card, .yt-card, .insta-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// Quando visível
document.addEventListener('DOMContentLoaded', () => {
  // Re-seleciona após renderização
  setTimeout(() => {
    document.querySelectorAll('.sobre-card, .trilha-card, .yt-card, .insta-card').forEach(el => {
      observer.observe(el);
    });
  }, 100);
});

// Estilo CSS para visível (adiciona via JS para simplicidade)
const style = document.createElement('style');
style.textContent = `.visivel { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);

// ============================================================
// 12. INICIALIZAÇÃO — RODA TUDO
// ============================================================

// Aguarda o DOM carregar completamente
document.addEventListener('DOMContentLoaded', () => {
  carregarTextos();
  renderizarInstagram();
  renderizarYoutube();
  renderizarTrilhas();
  renderizarOpcoesTrilhas();

  // Pequeno delay para a animação de entrada funcionar
  setTimeout(() => {
    document.querySelectorAll('.sobre-card, .trilha-card, .yt-card, .insta-card').forEach(el => {
      observer.observe(el);
    });
  }, 200);
});