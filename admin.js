/* =========================================
   CEARC - CENTRO DE EDUCAÇÃO AMBIENTAL ROBERTO CIVITA — ADMIN.JS
   =========================================
   O que este arquivo faz:
   1. Sistema de login com localStorage
   2. Navegação entre seções do painel
   3. Dashboard com estatísticas
   4. CRUD de posts do Instagram
   5. CRUD de vídeos do YouTube
   6. CRUD de trilhas
   7. Gerenciamento de reservas
   8. Edição de textos do site
   9. Configurações de senha
   10. Toast de notificações
   ========================================= */

// ============================================================
// 1. CONFIGURAÇÕES E ESTADO
// ============================================================

// Credenciais padrão (salvas no localStorage quando alteradas)
const CREDS_PADRAO = { usuario: 'admin', senha: 'parque2025' };

// Dados padrão para carregar no início
const DADOS_PADRAO = {
  instagramPosts: [
    { id: 1, emoji: "🦜", cor: "#C8E6B0", legenda: "Avistamento raro de arara-azul no setor norte! 🌿", data: "Há 2 dias", curtidas: "1.2k", comentarios: "48" },
    { id: 2, emoji: "🌅", cor: "#FFE0B2", legenda: "Nascer do sol na Trilha do Mirante — espetacular!", data: "Há 4 dias", curtidas: "2.8k", comentarios: "102" },
    { id: 3, emoji: "🍃", cor: "#DCEDC8", legenda: "A flora do parque em plena floração nessa época do ano 🌺", data: "Há 1 semana", curtidas: "987", comentarios: "34" },
    { id: 4, emoji: "🦋", cor: "#F3E5F5", legenda: "Expedição de borboletas com pesquisadores da USP", data: "Há 1 semana", curtidas: "756", comentarios: "29" },
    { id: 5, emoji: "🌊", cor: "#B3E5FC", legenda: "Cachoeira do Véu da Noiva — sua visita mais inesquecível!", data: "Há 10 dias", curtidas: "3.1k", comentarios: "167" },
    { id: 6, emoji: "🏕️", cor: "#D7CCC8", legenda: "Área de camping na área sul está reaberta para reservas! ⛺", data: "Há 2 semanas", curtidas: "542", comentarios: "88" }
  ],
  ytVideos: [
    { id: 1, emoji: "🎥", cor: "#E8F5E9", titulo: "Trilha do Mirante — Guia Completo 4K | CEARC", views: "24 mil visualizações", data: "Há 3 dias", duracao: "18:45", link: "https://youtube.com" },
    { id: 2, emoji: "🦉", cor: "#FFF8E1", titulo: "Fauna Noturna: O que viver no Parque depois do pôr do sol", views: "12 mil visualizações", data: "Há 1 semana", duracao: "22:10", link: "https://youtube.com" },
    { id: 3, emoji: "🌿", cor: "#E0F2F1", titulo: "Próximos Eventos — Programação Completa", views: "8.7 mil visualizações", data: "Há 2 semanas", duracao: "9:30", link: "https://youtube.com" }
  ],
  trilhas: [
    { id: 1, nome: "Trilha da Cachoeira", emoji: "💧", cor: "#B3E5FC", nivel: "facil", nivelLabel: "Fácil", duracao: "2h", distancia: "4 km", descricao: "Caminhada suave até a Cachoeira do Véu da Noiva. Ideal para famílias.", detalhes: "Trilha bem sinalizada e de fácil acesso, com deck de observação na cachoeira.", desnivel: "80m", recomendacoes: "Tênis, água (1L), protetor solar, repelente" },
    { id: 2, nome: "Trilha do Mirante", emoji: "🏔️", cor: "#FFE0B2", nivel: "moderada", nivelLabel: "Moderada", duracao: "4h", distancia: "9 km", descricao: "Vista panorâmica incrível do vale. Um dos percursos mais fotografados.", detalhes: "Trilha com trechos de subida íngreme nos últimos 2km. Vista de até 50km em dias claros.", desnivel: "320m", recomendacoes: "Tênis de trilha, bastões, 2L de água, lanche" },
    { id: 3, nome: "Trilha Serrana", emoji: "⛰️", cor: "#FFCCBC", nivel: "dificil", nivelLabel: "Difícil", duracao: "7h", distancia: "18 km", descricao: "A trilha mais desafiadora do parque. Cristas e formações rochosas únicas.", detalhes: "Exclusiva para visitantes experientes. Exige boa condição física.", desnivel: "680m", recomendacoes: "Bota de trilha, 3L de água, kit de primeiros socorros" },
    { id: 4, nome: "Trilha Noturna", emoji: "🌙", cor: "#E8EAF6", nivel: "moderada", nivelLabel: "Moderada", duracao: "3h", distancia: "6 km", descricao: "Fauna noturna, vaga-lumes e astronomia. Saída às 18h30.", detalhes: "Lanterna fornecida pelo parque. Vagas limitadas.", desnivel: "120m", recomendacoes: "Calça comprida, casaco, repelente, calçado fechado" }
  ],
  aviso: "🌱 Temporada de trilhas noturnas abertas — Reserve com antecedência!",
  horarios: "Terça a domingo: 7h às 17h\nSegunda-feira: fechado para manutenção",
  sobreTexto: "O CEARC - Centro de Educação Ambiental Roberto Civita é um espaço voltado à conscientização e preservação do meio ambiente, localizado no Parque da Lagoinha, em Campos do Jordão (CJ), SP.",
  endereco: "Parque da Lagoinha — Campos do Jordão, SP",
  telefone: "(12) 3456-7890",
  email: "contato@cearc.com.br"
};

// ============================================================
// 2. FUNÇÕES UTILITÁRIAS DE ARMAZENAMENTO
// ============================================================

function obterDados() {
  try {
    const salvo = localStorage.getItem('parque_dados');
    if (salvo) return { ...DADOS_PADRAO, ...JSON.parse(salvo) };
  } catch (e) {}
  return { ...DADOS_PADRAO };
}

function salvarDados(dados) {
  localStorage.setItem('parque_dados', JSON.stringify(dados));
}

function obterReservas() {
  try {
    return JSON.parse(localStorage.getItem('parque_reservas') || '[]');
  } catch (e) { return []; }
}

function salvarReservas(reservas) {
  localStorage.setItem('parque_reservas', JSON.stringify(reservas));
}

function obterCreds() {
  try {
    const salvo = localStorage.getItem('parque_creds');
    if (salvo) return JSON.parse(salvo);
  } catch (e) {}
  return { ...CREDS_PADRAO };
}

function gerarId() {
  return Date.now() + Math.random();
}

// ============================================================
// 3. SISTEMA DE LOGIN
// ============================================================

document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const user = document.getElementById('loginUser').value.trim();
  const pass = document.getElementById('loginPass').value;
  const creds = obterCreds();

  if (user === creds.usuario && pass === creds.senha) {
    // Login bem-sucedido
    sessionStorage.setItem('admin_logado', 'sim');
    sessionStorage.setItem('admin_nome', user);
    mostrarPainel(user);
  } else {
    document.getElementById('loginErro').style.display = 'flex';
    document.getElementById('loginPass').value = '';
    document.getElementById('loginPass').focus();
  }
});

function mostrarPainel(nomeAdmin) {
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('adminPanel').style.display = 'flex';
  document.body.classList.remove('login-page');

  const nome = nomeAdmin || 'Admin';
  if (document.getElementById('adminNomeExibido')) {
    document.getElementById('adminNomeExibido').textContent = nome;
  }
  if (document.getElementById('adminNomeDash')) {
    document.getElementById('adminNomeDash').textContent = nome;
  }

  inicializarPainel();
}

function logout() {
  sessionStorage.removeItem('admin_logado');
  sessionStorage.removeItem('admin_nome');
  location.reload();
}

function toggleSenha() {
  const input = document.getElementById('loginPass');
  const icon = document.getElementById('eyeIcon');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fa-solid fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fa-solid fa-eye';
  }
}

// Verifica se já estava logado
window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('admin_logado') === 'sim') {
    const nome = sessionStorage.getItem('admin_nome') || 'Admin';
    mostrarPainel(nome);
  }
});

// ============================================================
// 4. NAVEGAÇÃO ENTRE SEÇÕES
// ============================================================

function inicializarPainel() {
  // Configura cliques na nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      const secao = this.dataset.section;
      irPara(secao);

      // Fecha sidebar no mobile
      document.getElementById('sidebar').classList.remove('open');
    });
  });

  // Renderiza o dashboard
  renderDashboard();
  carregarTextosSec();
}

function irPara(secao) {
  // Remove ativo de todos
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));

  // Ativa o escolhido
  const navItem = document.querySelector(`[data-section="${secao}"]`);
  if (navItem) navItem.classList.add('active');

  const sec = document.getElementById('sec-' + secao);
  if (sec) sec.classList.add('active');

  // Atualiza título da topbar
  const titulos = {
    dashboard:     'Dashboard',
    reservas:      'Gerenciar Reservas',
    instagram:     'Posts do Instagram',
    youtube:       'Vídeos do YouTube',
    trilhas:       'Trilhas',
    textos:        'Textos do Site',
    configuracoes: 'Configurações'
  };
  document.getElementById('pageTitle').textContent = titulos[secao] || secao;

  // Carrega conteúdo de cada seção
  if (secao === 'dashboard')     renderDashboard();
  if (secao === 'reservas')      renderReservas();
  if (secao === 'instagram')     renderListaInsta();
  if (secao === 'youtube')       renderListaYt();
  if (secao === 'trilhas')       renderListaTrilhas();
  if (secao === 'textos')        carregarTextosSec();
}

// Toggle sidebar mobile
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ============================================================
// 5. DASHBOARD
// ============================================================

function renderDashboard() {
  const dados = obterDados();
  const reservas = obterReservas();

  // Estatísticas
  document.getElementById('totalReservas').textContent = reservas.length;
  document.getElementById('reservasPendentes').textContent = reservas.filter(r => r.status === 'pendente').length;
  document.getElementById('totalPosts').textContent = (dados.instagramPosts || []).length;
  document.getElementById('totalVideos').textContent = (dados.ytVideos || []).length;

  // Últimas reservas
  const container = document.getElementById('ultimasReservas');
  const ultimas = reservas.slice(-5).reverse();

  if (ultimas.length === 0) {
    container.innerHTML = '<p class="vazio">Nenhuma reserva ainda.</p>';
    return;
  }

  container.innerHTML = ultimas.map(r => `
    <div class="mini-reserva">
      <div>
        <strong>${r.nome}</strong>
        <br><small>${r.data} — ${r.trilha}</small>
      </div>
      <span class="badge badge-${r.status}">${r.status}</span>
    </div>
  `).join('');
}

// ============================================================
// 6. GERENCIAR RESERVAS
// ============================================================

function renderReservas() {
  const filtro = document.getElementById('filtroStatus')?.value || '';
  let reservas = obterReservas();

  if (filtro) {
    reservas = reservas.filter(r => r.status === filtro);
  }

  const container = document.getElementById('listaReservas');

  if (reservas.length === 0) {
    container.innerHTML = '<p class="vazio">Nenhuma reserva encontrada.</p>';
    return;
  }

  container.innerHTML = reservas.slice().reverse().map(r => `
    <div class="reserva-item" id="res-${r.id}">
      <div class="reserva-info">
        <div class="reserva-nome">${r.nome}</div>
        <div class="reserva-detalhe">
          <span>📅 ${r.data}</span>
          <span>👥 ${r.pessoas} pessoa(s)</span>
          <span>🥾 ${r.trilha}</span>
          <span>📧 ${r.email}</span>
          <span>📞 ${r.telefone}</span>
        </div>
        <div><small style="color:#aaa">${r.criadoEm}</small></div>
        ${r.observacoes ? `<div style="margin-top:6px;font-size:0.82rem;color:#555">💬 ${r.observacoes}</div>` : ''}
      </div>
      <div class="reserva-acoes">
        <span class="badge badge-${r.status}">${r.status}</span>
        ${r.status !== 'confirmado' ? `<button class="btn-status btn-confirmar" onclick="atualizarStatus(${r.id},'confirmado')">✓ Confirmar</button>` : ''}
        ${r.status !== 'cancelado' ? `<button class="btn-status btn-cancelar" onclick="atualizarStatus(${r.id},'cancelado')">✕ Cancelar</button>` : ''}
        <button class="btn-status btn-excluir" onclick="excluirReserva(${r.id})">🗑</button>
      </div>
    </div>
  `).join('');
}

function atualizarStatus(id, novoStatus) {
  const reservas = obterReservas().map(r => {
    if (r.id === id) return { ...r, status: novoStatus };
    return r;
  });
  salvarReservas(reservas);
  renderReservas();
  renderDashboard();
  toast(`Reserva marcada como: ${novoStatus}`);
}

function excluirReserva(id) {
  if (!confirm('Excluir esta reserva?')) return;
  const reservas = obterReservas().filter(r => r.id !== id);
  salvarReservas(reservas);
  renderReservas();
  renderDashboard();
  toast('Reserva excluída.');
}

function limparReservas() {
  if (!confirm('Excluir TODAS as reservas? Esta ação não pode ser desfeita.')) return;
  localStorage.removeItem('parque_reservas');
  renderReservas();
  renderDashboard();
  toast('Todas as reservas foram removidas.', 'aviso');
}

// ============================================================
// 7. INSTAGRAM
// ============================================================

function adicionarPost() {
  const emoji     = document.getElementById('instaEmoji').value.trim() || '🌿';
  const cor       = document.getElementById('instaCor').value;
  const legenda   = document.getElementById('instaLegenda').value.trim();
  const data      = document.getElementById('instaData').value.trim() || 'Agora';
  const curtidas  = document.getElementById('instaCurtidas').value.trim() || '0';
  const coments   = document.getElementById('instaComentarios').value.trim() || '0';

  if (!legenda) { toast('Preencha a legenda do post.', 'aviso'); return; }

  const dados = obterDados();
  const novoPost = { id: gerarId(), emoji, cor, legenda, data, curtidas, comentarios: coments };
  dados.instagramPosts = [...(dados.instagramPosts || []), novoPost];
  salvarDados(dados);

  // Limpa o formulário
  document.getElementById('instaEmoji').value = '';
  document.getElementById('instaLegenda').value = '';
  document.getElementById('instaData').value = '';
  document.getElementById('instaCurtidas').value = '';
  document.getElementById('instaComentarios').value = '';

  renderListaInsta();
  toast('Post adicionado! ✅');
}

function removerPost(id) {
  if (!confirm('Remover este post?')) return;
  const dados = obterDados();
  dados.instagramPosts = (dados.instagramPosts || []).filter(p => p.id !== id);
  salvarDados(dados);
  renderListaInsta();
  toast('Post removido.');
}

function renderListaInsta() {
  const dados = obterDados();
  const posts = dados.instagramPosts || [];
  const container = document.getElementById('listaInsta');

  if (posts.length === 0) {
    container.innerHTML = '<p class="vazio">Nenhum post cadastrado.</p>';
    return;
  }

  container.innerHTML = posts.map(p => `
    <div class="item-card">
      <div class="item-card-icon" style="background:${p.cor || '#C8E6B0'}">${p.emoji || '🌿'}</div>
      <div class="item-card-info">
        <strong>${p.legenda}</strong>
        <small>❤️ ${p.curtidas} curtidas · 💬 ${p.comentarios} comentários · ${p.data}</small>
      </div>
      <div class="item-card-acoes">
        <button class="btn-status btn-excluir" onclick="removerPost(${p.id})" title="Remover">🗑</button>
      </div>
    </div>
  `).join('');
}

// ============================================================
// 8. YOUTUBE
// ============================================================

function adicionarVideo() {
  const emoji   = document.getElementById('ytEmoji').value.trim() || '🎥';
  const cor     = document.getElementById('ytCor').value;
  const titulo  = document.getElementById('ytTitulo').value.trim();
  const link    = document.getElementById('ytLink').value.trim() || 'https://youtube.com';
  const views   = document.getElementById('ytViews').value.trim() || '0 views';
  const data    = document.getElementById('ytData').value.trim() || 'Agora';
  const duracao = document.getElementById('ytDuracao').value.trim() || '00:00';

  if (!titulo) { toast('Preencha o título do vídeo.', 'aviso'); return; }

  const dados = obterDados();
  const novoVideo = { id: gerarId(), emoji, cor, titulo, link, views, data, duracao };
  dados.ytVideos = [...(dados.ytVideos || []), novoVideo];
  salvarDados(dados);

  // Limpa
  document.getElementById('ytEmoji').value = '';
  document.getElementById('ytTitulo').value = '';
  document.getElementById('ytLink').value = '';
  document.getElementById('ytViews').value = '';
  document.getElementById('ytData').value = '';
  document.getElementById('ytDuracao').value = '';

  renderListaYt();
  toast('Vídeo adicionado! ✅');
}

function removerVideo(id) {
  if (!confirm('Remover este vídeo?')) return;
  const dados = obterDados();
  dados.ytVideos = (dados.ytVideos || []).filter(v => v.id !== id);
  salvarDados(dados);
  renderListaYt();
  toast('Vídeo removido.');
}

function renderListaYt() {
  const dados = obterDados();
  const videos = dados.ytVideos || [];
  const container = document.getElementById('listaYt');

  if (videos.length === 0) {
    container.innerHTML = '<p class="vazio">Nenhum vídeo cadastrado.</p>';
    return;
  }

  container.innerHTML = videos.map(v => `
    <div class="item-card">
      <div class="item-card-icon" style="background:${v.cor || '#E8F5E9'}">${v.emoji || '🎥'}</div>
      <div class="item-card-info">
        <strong>${v.titulo}</strong>
        <small>▶ ${v.views} · ⏱ ${v.duracao} · ${v.data}</small>
      </div>
      <div class="item-card-acoes">
        <a href="${v.link}" target="_blank" class="btn-status" style="text-decoration:none;padding:6px 10px;border-radius:6px;border:1.5px solid #ddd;font-size:0.75rem;color:#555">↗</a>
        <button class="btn-status btn-excluir" onclick="removerVideo(${v.id})" title="Remover">🗑</button>
      </div>
    </div>
  `).join('');
}

// ============================================================
// 9. TRILHAS
// ============================================================

function adicionarTrilha() {
  const nivelVal = document.getElementById('trilhaNivel').value;
  const nivelLabels = { facil: 'Fácil', moderada: 'Moderada', dificil: 'Difícil' };

  const trilha = {
    id:          gerarId(),
    emoji:       document.getElementById('trilhaEmoji').value.trim() || '🌲',
    cor:         document.getElementById('trilhaCor').value,
    nome:        document.getElementById('trilhaNome').value.trim(),
    nivel:       nivelVal,
    nivelLabel:  nivelLabels[nivelVal],
    duracao:     document.getElementById('trilhaDuracao').value.trim(),
    distancia:   document.getElementById('trilhaDistancia').value.trim(),
    desnivel:    document.getElementById('trilhaDesnivel').value.trim(),
    descricao:   document.getElementById('trilhaDesc').value.trim(),
    detalhes:    document.getElementById('trilhaDetalhes').value.trim(),
    recomendacoes: document.getElementById('trilhaLevar').value.trim()
  };

  if (!trilha.nome) { toast('Preencha o nome da trilha.', 'aviso'); return; }

  const dados = obterDados();
  dados.trilhas = [...(dados.trilhas || []), trilha];
  salvarDados(dados);

  // Limpa formulário
  ['trilhaEmoji','trilhaNome','trilhaDuracao','trilhaDistancia','trilhaDesnivel','trilhaDesc','trilhaDetalhes','trilhaLevar'].forEach(id => {
    document.getElementById(id).value = '';
  });

  renderListaTrilhas();
  toast('Trilha adicionada! ✅');
}

function removerTrilha(id) {
  if (!confirm('Remover esta trilha?')) return;
  const dados = obterDados();
  dados.trilhas = (dados.trilhas || []).filter(t => t.id !== id);
  salvarDados(dados);
  renderListaTrilhas();
  toast('Trilha removida.');
}

function renderListaTrilhas() {
  const dados = obterDados();
  const trilhas = dados.trilhas || [];
  const container = document.getElementById('listaTrilhas');

  if (trilhas.length === 0) {
    container.innerHTML = '<p class="vazio">Nenhuma trilha cadastrada.</p>';
    return;
  }

  const cores = { facil: '#E8F5E9', moderada: '#FFF3E0', dificil: '#FFEBEE' };
  const coresTxt = { facil: '#2E7D32', moderada: '#E65100', dificil: '#C62828' };

  container.innerHTML = trilhas.map(t => `
    <div class="item-card">
      <div class="item-card-icon" style="background:${t.cor || '#C8E6B0'}">${t.emoji || '🌲'}</div>
      <div class="item-card-info">
        <strong>${t.nome}</strong>
        <small>
          <span style="background:${cores[t.nivel]};color:${coresTxt[t.nivel]};padding:1px 8px;border-radius:4px;font-weight:600;font-size:0.72rem">${t.nivelLabel}</span>
          &nbsp;⏱ ${t.duracao} &nbsp;📍 ${t.distancia}
        </small>
      </div>
      <div class="item-card-acoes">
        <button class="btn-status btn-excluir" onclick="removerTrilha(${t.id})" title="Remover">🗑</button>
      </div>
    </div>
  `).join('');
}

// ============================================================
// 10. TEXTOS DO SITE
// ============================================================

function carregarTextosSec() {
  const dados = obterDados();
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
  set('txtAviso', dados.aviso);
  set('txtSobre', dados.sobreTexto);
  set('txtHorarios', dados.horarios);
  set('txtEndereco', dados.endereco);
  set('txtTelefone', dados.telefone);
  set('txtEmail', dados.email);
}

function salvarTextos() {
  const dados = obterDados();
  const get = id => { const el = document.getElementById(id); return el ? el.value : ''; };

  dados.aviso       = get('txtAviso');
  dados.sobreTexto  = get('txtSobre');
  dados.horarios    = get('txtHorarios');
  dados.endereco    = get('txtEndereco');
  dados.telefone    = get('txtTelefone');
  dados.email       = get('txtEmail');

  salvarDados(dados);
  toast('Textos salvos com sucesso! ✅');
}

// ============================================================
// 11. CONFIGURAÇÕES DE SENHA
// ============================================================

function salvarSenha() {
  const user  = document.getElementById('cfgUser').value.trim();
  const senha = document.getElementById('cfgSenha').value;
  const conf  = document.getElementById('cfgSenhaConf').value;

  if (!user)          { toast('Informe o nome de usuário.', 'aviso'); return; }
  if (senha.length < 6) { toast('A senha deve ter pelo menos 6 caracteres.', 'aviso'); return; }
  if (senha !== conf) { toast('As senhas não coincidem.', 'erro'); return; }

  localStorage.setItem('parque_creds', JSON.stringify({ usuario: user, senha }));
  toast('Senha atualizada com sucesso! 🔒');

  document.getElementById('cfgUser').value = '';
  document.getElementById('cfgSenha').value = '';
  document.getElementById('cfgSenhaConf').value = '';
}

// ============================================================
// 12. EXPORTAR / RESETAR DADOS
// ============================================================

function exportarDados() {
  const dados = obterDados();
  const reservas = obterReservas();
  const exportObj = { dados, reservas, exportadoEm: new Date().toLocaleString('pt-BR') };

  const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'cearc-dados.json';
  a.click();
  URL.revokeObjectURL(url);
  toast('Dados exportados! 📁');
}

function resetarDados() {
  if (!confirm('Restaurar todos os dados para o padrão? Suas alterações serão perdidas.')) return;
  localStorage.removeItem('parque_dados');
  localStorage.removeItem('parque_reservas');
  toast('Dados restaurados para o padrão.', 'aviso');
  renderDashboard();
  carregarTextosSec();
}

// ============================================================
// 13. TOAST DE NOTIFICAÇÃO
// ============================================================

let toastTimeout;

function toast(mensagem, tipo = 'sucesso') {
  const el = document.getElementById('toast');
  el.textContent = mensagem;
  el.className = 'toast';
  if (tipo === 'erro') el.classList.add('erro');
  if (tipo === 'aviso') el.classList.add('aviso');

  // Mostra
  requestAnimationFrame(() => {
    el.classList.add('show');
  });

  // Esconde após 3s
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    el.classList.remove('show');
  }, 3000);
}