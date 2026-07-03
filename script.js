/* ═══════════════════════════════════════════════
   MONOLITH PRIVATE — ENGINE DE DADOS
   ═══════════════════════════════════════════════ */

// ── USUÁRIO DO COFRE ──
const DEFAULT_OWNER_NAME = 'Caio Bergo de Oliveira';
const VAULT_LOGIN = 'caizzly@icloud.com';
const VAULT_PASSWORD = 'Cpb061022@';

// ══════════════════════════════════════
// ESTADO GLOBAL — tudo que você edita
// ══════════════════════════════════════
const defaultData = {
  config: {
    hideValues: false,
    currency: 'BRL',
    gastoAlertaLimite: 3000,
  },
  // Saldo atual do caixa
  saldoAtual: 32650.90,

  // Suas contas e ativos (cartões do topo)
  ativos: [
    { id: 1, nome: 'Capital Líquido',   tipo: 'liquidez',     saldo: 32650.90, descricao: 'Conta corrente e dinheiro imediato' },
    { id: 2, nome: 'Carteira de Investimentos', tipo: 'investimento', saldo: 78400.00, descricao: 'Ações, fundos, renda fixa e cripto' },
    { id: 3, nome: 'Reserva de Segurança', tipo: 'reserva', saldo: 18000.00, descricao: 'Proteção para emergências e oportunidades' },
    { id: 4, nome: 'Despesas Fixas', tipo: 'despesa', saldo: 4520.00, descricao: 'Soma das despesas obrigatórias do mês' },
  ],

  // KPIs do dashboard
  kpis: {
    faturamentoTotal: 128540.80,
    lucroLiquido:     42350.90,
    novosClientes:    254,
    ticketMedio:      285.60,
    deltaBilling:     18.5,
    deltaProfit:      12.7,
    deltaClients:     8.3,
    deltaTkt:         10.1,
  },

  // Histórico de faturamento mensal (últimos 6 meses)
  faturamentoMensal: [
    { mes: 'Jan', valor: 22000 },
    { mes: 'Fev', valor: 45000 },
    { mes: 'Mar', valor: 62000 },
    { mes: 'Abr', valor: 58000 },
    { mes: 'Mai', valor: 80000 },
    { mes: 'Jun', valor: 128540 },
  ],

  // Distribuição de receitas
  distribuicao: [
    { categoria: 'Vendas',  percentual: 35, cor: '#D4AF37' },
    { categoria: 'Serviços',  percentual: 25, cor: '#6b6b72' },
    { categoria: 'Investimentos',  percentual: 30, cor: '#4caf82' },
    { categoria: 'Outros',    percentual: 10, cor: '#4a4a52' },
  ],

  // Produtos mais vendidos
  produtos: [
    { id: 1, nome: 'Copo Stanley Laser',    vendas: 320, faturamento: 38400.00 },
    { id: 2, nome: 'Caneca Personalizada',  vendas: 278, faturamento: 27800.00 },
    { id: 3, nome: 'Chaveiro Acrílico',     vendas: 192, faturamento:  9600.00 },
    { id: 4, nome: 'Placa de Inox',         vendas: 154, faturamento:  7700.00 },
    { id: 5, nome: 'Garrafa Térmica',       vendas: 130, faturamento:  6500.00 },
  ],

  // Transações (entradas e saídas)
  transacoes: [
    { id: 1,  descricao: 'Juliana Martins',  data: '2026-06-29 14:32', tipo: 'ENTRADA', valor: 450.00,  status: 'EFETIVADO', categoria: 'Venda' },
    { id: 2,  descricao: 'Carlos Eduardo',   data: '2026-06-29 13:47', tipo: 'ENTRADA', valor: 780.00,  status: 'EFETIVADO', categoria: 'Venda' },
    { id: 3,  descricao: 'Rendimento Carteira', data: '2026-06-29 12:18', tipo: 'ENTRADA', valor: 920.00, status: 'EFETIVADO', categoria: 'Lucro de Investimento' },
    { id: 4,  descricao: 'Fernando Lima',    data: '2026-06-29 11:05', tipo: 'SAIDA',   valor: 670.00,  status: 'EFETIVADO', categoria: 'Fornecedor' },
    { id: 5,  descricao: 'Ana Beatriz',      data: '2026-06-29 10:22', tipo: 'ENTRADA', valor: 560.00,  status: 'EFETIVADO', categoria: 'Venda' },
    { id: 6,  descricao: 'Aluguel Galpão',   data: '2026-06-28 09:00', tipo: 'SAIDA',   valor: 2500.00, status: 'EFETIVADO', categoria: 'Despesa Fixa' },
    { id: 7,  descricao: 'Roberto Almeida',  data: '2026-06-27 16:30', tipo: 'ENTRADA', valor: 1200.00, status: 'EFETIVADO', categoria: 'Serviço' },
    { id: 8,  descricao: 'Aporte Mensal', data: '2026-06-27 08:00', tipo: 'SAIDA', valor: 1200.00, status: 'EFETIVADO', categoria: 'Aporte' },
    { id: 9,  descricao: 'Daniela Costa',    data: '2026-06-26 14:00', tipo: 'ENTRADA', valor: 890.00,  status: 'EFETIVADO', categoria: 'Venda' },
    { id: 10, descricao: 'Insumos Laser',    data: '2026-06-26 10:00', tipo: 'SAIDA',   valor: 1800.00, status: 'EFETIVADO', categoria: 'Fornecedor' },
  ],

  // Receitas fixas previstas (próximo mês)
  receitasFixasPrevistas: 45000.00,
  mediaGastosVariaveis: 12000.00,
};

// ── CARREGA DADOS DO STORAGE ──
function loadData() {
  try {
    const saved = localStorage.getItem('monolith_data');
    if (saved) return mergeData(JSON.parse(saved));
  } catch(e) {}
  return JSON.parse(JSON.stringify(defaultData));
}

function saveData() {
  state = mergeData(state);
  localStorage.setItem('monolith_data', JSON.stringify(state));
  renderAll();
}

function mergeData(data) {
  return {
    ...JSON.parse(JSON.stringify(defaultData)),
    ...data,
    config: { ...defaultData.config, ...(data?.config || {}) },
    kpis: { ...defaultData.kpis, ...(data?.kpis || {}) },
    ativos: data?.ativos || defaultData.ativos,
    produtos: data?.produtos || defaultData.produtos,
    transacoes: data?.transacoes || defaultData.transacoes,
    faturamentoMensal: data?.faturamentoMensal || defaultData.faturamentoMensal,
    distribuicao: data?.distribuicao || defaultData.distribuicao,
  };
}

let state = loadData();
let hideValues = false;

const icons = {
  eye: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  dollar: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  trending: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  users: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  cart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  plus: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  trash: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  edit: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  x: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  bell: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  settings: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  chart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  activity: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  briefcase: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  home: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  calendar: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  ai: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>`,
  lock: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
};

// ══════════════════════════════════════
// AUTENTICAÇÃO
// ══════════════════════════════════════
function setLoggedUserName(name) {
  const cleanName = name.trim().replace(/\s+/g, ' ');
  const firstName = cleanName.split(' ')[0] || cleanName;
  const lastName = cleanName.split(' ').slice(1).join(' ');
  const topbarName = lastName ? `${firstName} <span>${lastName}</span>` : firstName;

  document.getElementById('sidebar-name').textContent = cleanName;
  document.getElementById('sidebar-avatar').textContent = initials(cleanName);
  document.getElementById('topbar-name').innerHTML = topbarName;
}

function tentarLogin() {
  const loginInput = document.getElementById('auth-login');
  const pwInput = document.getElementById('auth-password');
  const authError = document.getElementById('auth-error');
  const authScreen  = document.getElementById('auth-screen');
  const dashScreen  = document.getElementById('dashboard-screen');

  if (!loginInput || !pwInput) return;

  const login = loginInput.value.trim().toLowerCase();
  const password = pwInput.value;

  if (login !== VAULT_LOGIN || password !== VAULT_PASSWORD) {
    authError.textContent = 'Login ou senha incorretos.';
    pwInput.value = '';
    pwInput.focus();
    setTimeout(() => { authError.textContent = ''; }, 3000);
    return;
  }

  authError.textContent = '';
  localStorage.setItem('monolith_last_login', login);
  setLoggedUserName(DEFAULT_OWNER_NAME);

  authScreen.style.opacity = '0';
  authScreen.style.transition = 'opacity 0.3s ease';
  setTimeout(() => {
    authScreen.style.display = 'none';
    dashScreen.style.display = 'flex';
    dashScreen.style.opacity = '0';
    dashScreen.style.transition = 'opacity 0.3s ease';
    requestAnimationFrame(() => { dashScreen.style.opacity = '1'; });
    initDashboard();
  }, 300);
}

function initAuth() {
  const loginInput = document.getElementById('auth-login');
  const pwInput = document.getElementById('auth-password');
  const authForm = document.getElementById('auth-form');
  const eyeBtn = document.getElementById('eye-toggle');

  if (loginInput) {
    loginInput.value = localStorage.getItem('monolith_last_login') || VAULT_LOGIN;
  }

  if (eyeBtn && pwInput) {
    eyeBtn.innerHTML = icons.eye;
    eyeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const isText = pwInput.type === 'text';
      pwInput.type = isText ? 'password' : 'text';
      eyeBtn.innerHTML = isText ? icons.eye : icons.eyeOff;
      eyeBtn.title = isText ? 'Mostrar senha' : 'Ocultar senha';
    });
  }

  // Submit do formulário — previne reload da página
  if (authForm) {
    authForm.addEventListener('submit', function(e) {
      e.preventDefault();
      e.stopPropagation();
      tentarLogin();
      return false;
    });
  }

  // Enter nos inputs também funciona
  [loginInput, pwInput].forEach(input => {
    if (!input) return;
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        tentarLogin();
      }
    });
  });

  if (pwInput) {
    pwInput.focus();
  }
}

// ══════════════════════════════════════
// ÍCONES SVG (inline, sem deps)
// ══════════════════════════════════════


// ══════════════════════════════════════
// FORMATADORES
// ══════════════════════════════════════
function fmt(v) {
  return 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtShort(v) {
  if (v >= 1000000) return 'R$ ' + (v/1000000).toFixed(1) + 'M';
  if (v >= 1000) return 'R$ ' + (v/1000).toFixed(0) + 'K';
  return fmt(v);
}
function fmtDate(str) {
  const d = new Date(str.replace(' ', 'T'));
  return d.toLocaleDateString('pt-BR') + ' — ' + str.split(' ')[1];
}
function initials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
}
function todayStr() {
  return new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
}

// ══════════════════════════════════════
// NAVEGAÇÃO
// ══════════════════════════════════════
let currentPage = 'dashboard';

function navigate(page) {
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page)?.classList.add('active');
  document.querySelector(`.nav-item[data-page="${page}"]`)?.classList.add('active');

  // Fecha sidebar no mobile
  fecharSidebar();

  renderPage(page);
}

function abrirSidebar() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('sidebar-overlay')?.classList.add('open');
}

function fecharSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebar-overlay')?.classList.remove('open');
}

function renderPage(page) {
  switch(page) {
    case 'dashboard': renderDashboard(); break;
    case 'financeiro': renderFinanceiro(); break;
    case 'vendas': renderVendas(); break;
    case 'produtos': renderProdutos(); break;
    case 'clientes': renderClientes(); break;
    case 'relatorios': renderRelatorios(); break;
    case 'configuracoes': renderConfiguracoes(); break;
  }
}

// ══════════════════════════════════════
// INIT DASHBOARD
// ══════════════════════════════════════
function initDashboard() {
  // Data atual
  document.getElementById('current-date').textContent = todayStr();

  // Toggle ocultar valores
  document.getElementById('hide-values-btn')?.addEventListener('click', () => {
    hideValues = !hideValues;
    document.querySelectorAll('.card-value').forEach(el => {
      el.classList.toggle('blur', hideValues);
    });
  });

  // Nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => navigate(item.dataset.page));
  });

  // Lançamento rápido
  document.getElementById('quick-entry-btn')?.addEventListener('click', () => openModal('modal-lancamento'));

  navigate('dashboard');
}

function renderAll() { renderPage(currentPage); }

// ══════════════════════════════════════
// PÁGINA: DASHBOARD
// ══════════════════════════════════════
function renderDashboard() {
  const k = state.kpis;
  // KPIs
  setVal('kpi-faturamento', fmt(k.faturamentoTotal));
  setVal('kpi-lucro', fmt(k.lucroLiquido));
  setVal('kpi-clientes', k.novosClientes);
  setVal('kpi-ticket', fmt(k.ticketMedio));
  setVal('kpi-delta-billing', `▲ ${k.deltaBilling}%`);
  setVal('kpi-delta-profit', `▲ ${k.deltaProfit}%`);
  setVal('kpi-delta-clients', `▲ ${k.deltaClients}%`);
  setVal('kpi-delta-ticket', `▲ ${k.deltaTkt}%`);

  // Saldo caixa
  setVal('cashflow-saldo', fmt(state.saldoAtual));

  // Entradas e saídas das transações efetivadas
  const entradas = state.transacoes.filter(t => t.tipo === 'ENTRADA' && t.status === 'EFETIVADO').reduce((a, t) => a + t.valor, 0);
  const saidas   = state.transacoes.filter(t => t.tipo === 'SAIDA'   && t.status === 'EFETIVADO').reduce((a, t) => a + t.valor, 0);
  setVal('cashflow-entradas', fmt(entradas));
  setVal('cashflow-saidas', fmt(saidas));

  // Últimas transações (top 5)
  renderUltimasVendas();

  // Produtos
  renderTopProdutos();

  // Legenda de distribuição
  renderLegendaDistribuicao();

  // Gráficos
  setTimeout(() => {
    drawLineChart('chart-faturamento', state.faturamentoMensal);
    drawDonut('chart-distribuicao', state.distribuicao);
    drawCashflowChart('chart-cashflow', state.transacoes);
  }, 50);
}

function setVal(id, v) {
  const el = document.getElementById(id);
  if (el) el.textContent = v;
}

function renderUltimasVendas() {
  const cont = document.getElementById('ultimas-vendas');
  if (!cont) return;
  const recentes = [...state.transacoes].slice(0, 5);
  cont.innerHTML = recentes.map(t => `
    <div class="tx-item">
      <div class="tx-avatar">${initials(t.descricao)}</div>
      <div class="tx-info">
        <div class="tx-name">${t.descricao}</div>
        <div class="tx-date">${fmtDate(t.data)} · ${t.categoria}</div>
      </div>
      <div class="tx-amount ${t.tipo === 'ENTRADA' ? 'entrada' : 'saida'}">
        ${t.tipo === 'ENTRADA' ? '' : '−'}${fmt(t.valor)}
      </div>
    </div>
  `).join('');
}

function renderLegendaDistribuicao() {
  const cont = document.getElementById('legend-distribuicao');
  if (!cont) return;
  cont.innerHTML = state.distribuicao.map(d => `
    <div class="legend-item">
      <div class="legend-dot-label"><div class="legend-dot" style="background:${d.cor}"></div>${d.categoria}</div>
      <div class="legend-pct">${d.percentual}%</div>
    </div>
  `).join('');
}

function renderTopProdutos() {
  const cont = document.getElementById('top-produtos');
  if (!cont) return;
  const sorted = [...state.produtos].sort((a,b) => b.vendas - a.vendas);
  cont.innerHTML = sorted.map((p, i) => `
    <tr>
      <td>
        <div class="product-name">
          <span class="product-rank">${i+1}</span>
          ${p.nome}
        </div>
      </td>
      <td><span style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--muted)">${p.vendas}</span></td>
      <td>${fmt(p.faturamento)}</td>
    </tr>
  `).join('');
}

// ══════════════════════════════════════
// PÁGINA: FINANCEIRO
// ══════════════════════════════════════
function renderFinanceiro() {
  const cont = document.getElementById('page-financeiro');
  if (!cont) return;

  const totalAtivos = state.ativos.reduce((a, x) => a + (x.tipo !== 'despesa' ? x.saldo : 0), 0);
  const totalInvestimentos = state.ativos.filter(x => x.tipo === 'investimento').reduce((a, x) => a + x.saldo, 0);
  const totalReserva = state.ativos.filter(x => x.tipo === 'reserva').reduce((a, x) => a + x.saldo, 0);
  const totalDespesas = state.ativos.filter(x => x.tipo === 'despesa').reduce((a, x) => a + x.saldo, 0);
  const lucroInvestimentos = state.transacoes
    .filter(t => t.tipo === 'ENTRADA' && t.categoria === 'Lucro de Investimento')
    .reduce((a, t) => a + t.valor, 0);
  const aportes = state.transacoes
    .filter(t => t.categoria === 'Aporte')
    .reduce((a, t) => a + t.valor, 0);
  const alertas = getGastoAlerts();

  cont.innerHTML = `
    <div class="section-header">
      <span class="section-title">Visão Patrimonial</span>
      <button class="btn-gold" onclick="openModal('modal-ativo')">+ Novo Ativo/Investimento</button>
    </div>

    <div class="grid-3" style="margin-bottom:24px">
      <div class="card card-highlight" style="grid-column:span 2">
        <div class="card-label">Patrimônio Líquido Total</div>
        <div class="balance-display">${fmt(totalAtivos - totalDespesas)}</div>
        <div class="card-delta delta-up">▲ Calculado dos seus ativos cadastrados</div>
      </div>
      <div class="card">
        <div class="card-label">Despesas Fixas Mensais</div>
        <div class="card-value" style="font-size:20px;color:var(--red)">${fmt(totalDespesas)}</div>
        <div class="card-delta delta-label">Custo de vida mensal</div>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:24px">
      <div class="card"><div class="card-label">Investido</div><div class="card-value" style="font-size:20px;color:var(--green)">${fmt(totalInvestimentos)}</div></div>
      <div class="card"><div class="card-label">Reserva</div><div class="card-value" style="font-size:20px;color:var(--gold-text)">${fmt(totalReserva)}</div></div>
      <div class="card"><div class="card-label">Lucros de Investimento</div><div class="card-value" style="font-size:20px;color:var(--green)">${fmt(lucroInvestimentos)}</div></div>
      <div class="card"><div class="card-label">Aportes Registrados</div><div class="card-value" style="font-size:20px">${fmt(aportes)}</div></div>
    </div>

    <div class="card ${alertas.length ? 'spend-alert-card' : ''}" style="margin-bottom:24px">
      <div class="section-header">
        <span class="section-title">Alerta de Gastos</span>
        <span class="badge ${alertas.length ? 'badge-red' : 'badge-green'}">${alertas.length ? 'Atenção' : 'Tudo ok'}</span>
      </div>
      <div class="advisor-messages">
        ${alertas.length ? alertas.map(a => `
          <div class="advisor-msg alert">
            <div class="advisor-msg-label">${a.categoria}</div>
            ${a.texto}
          </div>
        `).join('') : `
          <div class="advisor-msg">
            <div class="advisor-msg-label">Controle saudável</div>
            Nenhuma categoria passou do limite de ${fmt(state.config.gastoAlertaLimite)} em saídas efetivadas.
          </div>
        `}
      </div>
    </div>

    <div class="section-header">
      <span class="section-title">Suas Contas & Ativos</span>
    </div>
    <div class="card" style="margin-bottom:20px">
      <table class="data-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Tipo</th>
            <th>Descrição</th>
            <th style="text-align:right">Saldo</th>
            <th style="text-align:right">Ações</th>
          </tr>
        </thead>
        <tbody>
          ${state.ativos.map(a => `
            <tr>
              <td style="font-weight:500">${a.nome}</td>
              <td><span class="badge ${assetBadgeClass(a.tipo)}">${a.tipo}</span></td>
              <td style="color:var(--muted);font-size:12px">${a.descricao}</td>
              <td style="font-family:'JetBrains Mono',monospace;font-size:13px;color:${a.tipo==='despesa'?'var(--red)':'var(--white)'}">${fmt(a.saldo)}</td>
              <td style="text-align:right">
                <button class="btn-ghost" onclick="editAtivo(${a.id})" style="margin-right:6px">${icons.edit}</button>
                <button class="btn-ghost" onclick="deleteAtivo(${a.id})">${icons.trash}</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="section-header"><span class="section-title">Projeção do Próximo Mês</span></div>
        <div class="projection-formula">
          <div class="formula-item">
            <div class="formula-item-label">Saldo Atual</div>
            <div class="formula-item-val gold">${fmtShort(state.saldoAtual)}</div>
          </div>
          <div class="formula-item">
            <div class="formula-item-label">Receitas Fixas Previstas</div>
            <div class="formula-item-val green">+${fmtShort(state.receitasFixasPrevistas)}</div>
          </div>
          <div class="formula-item">
            <div class="formula-item-label">Média de Gastos</div>
            <div class="formula-item-val red">-${fmtShort(state.mediaGastosVariaveis + totalDespesas)}</div>
          </div>
        </div>
        <div class="projection-result">
          <div class="projection-result-label">Projeção para Dia 30</div>
          <div class="projection-result-val">${fmt(state.saldoAtual + state.receitasFixasPrevistas - state.mediaGastosVariaveis - totalDespesas)}</div>
        </div>
        <div style="margin-top:16px;display:flex;gap:12px">
          <div class="form-group" style="flex:1;margin:0">
            <label class="form-label">Receitas Previstas (R$)</label>
            <input class="form-input" type="number" id="receitas-prev" value="${state.receitasFixasPrevistas}" onchange="state.receitasFixasPrevistas=+this.value;saveData()">
          </div>
          <div class="form-group" style="flex:1;margin:0">
            <label class="form-label">Média Gastos Variáveis (R$)</label>
            <input class="form-input" type="number" id="gastos-var" value="${state.mediaGastosVariaveis}" onchange="state.mediaGastosVariaveis=+this.value;saveData()">
          </div>
        </div>
      </div>
      <div class="card">
        <div class="section-header"><span class="section-title">Conselheiro AI</span></div>
        <div id="advisor-msgs" class="advisor-messages"></div>
      </div>
    </div>
  `;
  renderAdvisor();
}

function renderAdvisor() {
  const cont = document.getElementById('advisor-msgs');
  if (!cont) return;
  const totalAtivos = state.ativos.reduce((a, x) => a + (x.tipo !== 'despesa' ? x.saldo : 0), 0);
  const totalDespesas = state.ativos.filter(x => x.tipo === 'despesa').reduce((a, x) => a + x.saldo, 0);
  const mesesCobertura = totalDespesas > 0 ? Math.floor(totalAtivos / totalDespesas) : 0;
  const projecao = state.saldoAtual + state.receitasFixasPrevistas - state.mediaGastosVariaveis - totalDespesas;
  const entradas = state.transacoes.filter(t => t.tipo === 'ENTRADA').reduce((a, t) => a + t.valor, 0);
  const saidas = state.transacoes.filter(t => t.tipo === 'SAIDA').reduce((a, t) => a + t.valor, 0);
  const margem = entradas > 0 ? ((entradas - saidas) / entradas * 100).toFixed(1) : 0;

  const msgs = [];
  if (mesesCobertura >= 6) {
    msgs.push({ tipo: 'ok', label: 'Reserva de Segurança', texto: `Seu custo de vida está coberto por ${mesesCobertura} meses. Considere realocar excedente em liquidez de oportunidade.` });
  } else {
    msgs.push({ tipo: 'alert', label: 'Atenção: Reserva', texto: `Cobertura de apenas ${mesesCobertura} meses. Recomenda-se mínimo de 6 meses de cobertura antes de aportes agressivos.` });
  }
  if (projecao > state.saldoAtual) {
    msgs.push({ tipo: 'ok', label: 'Projeção Positiva', texto: `Projeção de fechamento do próximo mês: ${fmt(projecao)} — crescimento de ${fmt(projecao - state.saldoAtual)}.` });
  } else {
    msgs.push({ tipo: 'alert', label: 'Atenção: Projeção', texto: `Projeção revisada para ${fmt(projecao)}. Analise redução de gastos variáveis ou aumento de receita.` });
  }
  msgs.push({ tipo: 'ok', label: 'Margem Operacional', texto: `Margem atual de ${margem}% nas movimentações registradas.` });

  cont.innerHTML = msgs.map(m => `
    <div class="advisor-msg ${m.tipo === 'alert' ? 'alert' : ''}">
      <div class="advisor-msg-label">${m.label}</div>
      ${m.texto}
    </div>
  `).join('');
}

function assetBadgeClass(tipo) {
  if (tipo === 'investimento' || tipo === 'reserva') return 'badge-green';
  if (tipo === 'despesa') return 'badge-red';
  return 'badge-gold';
}

function getGastoAlerts() {
  const limite = Number(state.config.gastoAlertaLimite || 0);
  const ignorar = ['Aporte', 'Investimento'];
  const porCategoria = {};

  state.transacoes
    .filter(t => t.tipo === 'SAIDA' && t.status === 'EFETIVADO' && !ignorar.includes(t.categoria))
    .forEach(t => {
      porCategoria[t.categoria] = (porCategoria[t.categoria] || 0) + t.valor;
    });

  return Object.entries(porCategoria)
    .filter(([, total]) => total >= limite)
    .sort((a, b) => b[1] - a[1])
    .map(([categoria, total]) => ({
      categoria,
      total,
      texto: `Você já gastou ${fmt(total)} em ${categoria}. Vale revisar se esse gasto está trazendo retorno ou se pode ser reduzido.`,
    }));
}

// ══════════════════════════════════════
// PÁGINA: VENDAS / HISTÓRICO
// ══════════════════════════════════════
function renderVendas() {
  const cont = document.getElementById('page-vendas');
  if (!cont) return;

  const entradas = state.transacoes.filter(t => t.tipo === 'ENTRADA').reduce((a, t) => a + t.valor, 0);
  const saidas   = state.transacoes.filter(t => t.tipo === 'SAIDA').reduce((a, t) => a + t.valor, 0);

  cont.innerHTML = `
    <div class="section-header">
      <span class="section-title">The Ledger — Movimentações</span>
      <button class="btn-gold" onclick="openModal('modal-lancamento')">+ Lançar</button>
    </div>
    <div class="grid-3" style="margin-bottom:20px">
      <div class="card"><div class="card-label">Total Entradas</div><div class="card-value" style="font-size:20px;color:var(--green)">${fmt(entradas)}</div></div>
      <div class="card"><div class="card-label">Total Saídas</div><div class="card-value" style="font-size:20px;color:var(--red)">${fmt(saidas)}</div></div>
      <div class="card"><div class="card-label">Resultado Líquido</div><div class="card-value" style="font-size:20px">${fmt(entradas - saidas)}</div></div>
    </div>
    <div class="card">
      <table class="data-table">
        <thead>
          <tr>
            <th>Descrição</th>
            <th>Data</th>
            <th>Categoria</th>
            <th>Status</th>
            <th style="text-align:right">Valor</th>
            <th style="text-align:right">Ações</th>
          </tr>
        </thead>
        <tbody>
          ${state.transacoes.map(t => `
            <tr>
              <td style="font-weight:500">${t.descricao}</td>
              <td style="color:var(--muted);font-size:12px;font-family:'JetBrains Mono',monospace">${fmtDate(t.data)}</td>
              <td><span class="badge badge-gold" style="font-size:9px">${t.categoria}</span></td>
              <td><span class="badge ${t.status === 'EFETIVADO' ? 'badge-green' : 'badge-gold'}" style="font-size:9px">${t.status}</span></td>
              <td style="font-family:'JetBrains Mono',monospace;color:${t.tipo==='ENTRADA'?'var(--green)':'var(--muted)'};font-size:13px">
                ${t.tipo === 'ENTRADA' ? '+' : '−'}${fmt(t.valor)}
              </td>
              <td style="text-align:right;display:flex;gap:6px;justify-content:flex-end">
                <button class="btn-ghost action-btn" onclick="editTransacao(${t.id})">${icons.edit}<span>Editar</span></button>
                <button class="btn-ghost action-btn danger" onclick="deleteTransacao(${t.id})">${icons.trash}<span>Excluir</span></button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// ══════════════════════════════════════
// PÁGINA: PRODUTOS
// ══════════════════════════════════════
function renderProdutos() {
  const cont = document.getElementById('page-produtos');
  if (!cont) return;

  const totalVendas = state.produtos.reduce((a, p) => a + p.vendas, 0);
  const totalFat = state.produtos.reduce((a, p) => a + p.faturamento, 0);

  cont.innerHTML = `
    <div class="section-header">
      <span class="section-title">Catálogo de Produtos</span>
      <button class="btn-gold" onclick="openModal('modal-produto')">+ Novo Produto</button>
    </div>
    <div class="grid-3" style="margin-bottom:20px">
      <div class="card"><div class="card-label">Produtos Cadastrados</div><div class="card-value" style="font-size:28px">${state.produtos.length}</div></div>
      <div class="card"><div class="card-label">Total de Vendas</div><div class="card-value" style="font-size:28px">${totalVendas}</div></div>
      <div class="card"><div class="card-label">Faturamento Total</div><div class="card-value" style="font-size:20px">${fmt(totalFat)}</div></div>
    </div>
    <div class="card">
      <table class="data-table">
        <thead>
          <tr><th>#</th><th>Produto</th><th>Vendas</th><th style="text-align:right">Faturamento</th><th style="text-align:right">Ações</th></tr>
        </thead>
        <tbody>
          ${[...state.produtos].sort((a,b) => b.vendas - a.vendas).map((p, i) => `
            <tr>
              <td style="color:var(--muted-2);font-family:'JetBrains Mono',monospace;font-size:11px">${i+1}</td>
              <td style="font-weight:500">${p.nome}</td>
              <td style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--muted)">${p.vendas}</td>
              <td>${fmt(p.faturamento)}</td>
              <td style="text-align:right;display:flex;gap:6px;justify-content:flex-end">
                <button class="btn-ghost" onclick="editProduto(${p.id})">${icons.edit}</button>
                <button class="btn-ghost" onclick="deleteProduto(${p.id})">${icons.trash}</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// ══════════════════════════════════════
// PÁGINA: CLIENTES
// ══════════════════════════════════════
function renderClientes() {
  const cont = document.getElementById('page-clientes');
  if (!cont) return;
  // Extrai clientes das transações de entrada
  const clientesMap = {};
  state.transacoes.filter(t => t.tipo === 'ENTRADA').forEach(t => {
    if (!clientesMap[t.descricao]) clientesMap[t.descricao] = { nome: t.descricao, total: 0, compras: 0, ultima: t.data };
    clientesMap[t.descricao].total += t.valor;
    clientesMap[t.descricao].compras++;
    if (t.data > clientesMap[t.descricao].ultima) clientesMap[t.descricao].ultima = t.data;
  });
  const clientes = Object.values(clientesMap).sort((a, b) => b.total - a.total);

  cont.innerHTML = `
    <div class="section-header">
      <span class="section-title">Base de Clientes</span>
      <span style="font-size:12px;color:var(--muted)">${clientes.length} clientes únicos registrados</span>
    </div>
    <div class="card">
      <table class="data-table">
        <thead>
          <tr><th>Cliente</th><th>Compras</th><th>Última Compra</th><th style="text-align:right">Total Gasto</th></tr>
        </thead>
        <tbody>
          ${clientes.map(c => `
            <tr>
              <td>
                <div style="display:flex;align-items:center;gap:10px">
                  <div class="tx-avatar">${initials(c.nome)}</div>
                  <span style="font-weight:500">${c.nome}</span>
                </div>
              </td>
              <td style="color:var(--muted);font-size:12px">${c.compras}</td>
              <td style="color:var(--muted);font-size:12px;font-family:'JetBrains Mono',monospace">${fmtDate(c.ultima)}</td>
              <td style="font-family:'JetBrains Mono',monospace;color:var(--green)">${fmt(c.total)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
    <div style="margin-top:12px;font-size:11px;color:var(--muted);text-align:center">Clientes gerados automaticamente das movimentações registradas.</div>
  `;
}

// ══════════════════════════════════════
// PÁGINA: RELATÓRIOS
// ══════════════════════════════════════
function renderRelatorios() {
  const cont = document.getElementById('page-relatorios');
  if (!cont) return;
  const entradas = state.transacoes.filter(t => t.tipo === 'ENTRADA').reduce((a, t) => a + t.valor, 0);
  const saidas   = state.transacoes.filter(t => t.tipo === 'SAIDA').reduce((a, t) => a + t.valor, 0);
  const margem   = entradas > 0 ? ((entradas - saidas) / entradas * 100).toFixed(1) : 0;
  const melhorProd = [...state.produtos].sort((a, b) => b.faturamento - a.faturamento)[0];
  const tkMedio = entradas / state.transacoes.filter(t => t.tipo === 'ENTRADA').length || 0;

  cont.innerHTML = `
    <div class="section-header"><span class="section-title">Relatório Executivo</span></div>
    <div class="grid-3" style="margin-bottom:20px">
      <div class="card"><div class="card-label">Margem Líquida</div><div class="card-value" style="font-size:28px;color:var(--gold-text)">${margem}%</div></div>
      <div class="card"><div class="card-label">Ticket Médio</div><div class="card-value" style="font-size:20px">${fmt(tkMedio)}</div></div>
      <div class="card"><div class="card-label">Produto Estrela</div><div class="card-value" style="font-size:16px">${melhorProd?.nome || '—'}</div><div class="card-delta delta-up">${fmt(melhorProd?.faturamento || 0)}</div></div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="section-header"><span class="section-title">Faturamento por Período</span></div>
        <div class="chart-wrap" style="height:220px">
          <canvas id="chart-rel-fat"></canvas>
        </div>
      </div>
      <div class="card">
        <div class="section-header"><span class="section-title">Distribuição de Receitas</span></div>
        <div class="donut-wrap" style="margin-top:12px">
          <canvas id="chart-rel-donut" width="140" height="140" class="donut-canvas"></canvas>
          <div class="donut-legend">
            ${state.distribuicao.map(d => `
              <div class="legend-item">
                <div class="legend-dot-label"><div class="legend-dot" style="background:${d.cor}"></div>${d.categoria}</div>
                <div class="legend-pct">${d.percentual}%</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div style="margin-top:16px">
          <div class="form-label">Editar Distribuição</div>
          ${state.distribuicao.map((d, i) => `
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
              <div class="legend-dot" style="background:${d.cor};flex-shrink:0"></div>
              <span style="font-size:12px;color:var(--muted);flex:1">${d.categoria}</span>
              <input class="form-input" type="number" min="0" max="100" value="${d.percentual}" style="width:70px;padding:6px 10px"
                onchange="state.distribuicao[${i}].percentual=+this.value;saveData()">
              <span style="font-size:11px;color:var(--muted)">%</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  setTimeout(() => {
    drawLineChart('chart-rel-fat', state.faturamentoMensal);
    drawDonut('chart-rel-donut', state.distribuicao);
  }, 50);
}

// ══════════════════════════════════════
// PÁGINA: CONFIGURAÇÕES
// ══════════════════════════════════════
function renderConfiguracoes() {
  const cont = document.getElementById('page-configuracoes');
  if (!cont) return;
  cont.innerHTML = `
    <div class="section-header"><span class="section-title">Configurações do Vault</span></div>
    <div style="max-width:600px">
      <div class="settings-section">
        <div class="settings-title">Segurança</div>
        <div class="settings-row">
          <div><div class="settings-row-label">Login do Vault</div><div class="settings-row-desc">${VAULT_LOGIN}</div></div>
          <span class="badge badge-gold">Local</span>
        </div>
        <div class="settings-row">
          <div><div class="settings-row-label">Ocultar Valores</div><div class="settings-row-desc">Borrifica todos os valores monetários</div></div>
          <div class="toggle ${hideValues ? 'on' : ''}" onclick="hideValues=!hideValues;document.querySelectorAll('.card-value').forEach(e=>e.classList.toggle('blur',hideValues));this.classList.toggle('on')"></div>
        </div>
      </div>

      <div class="settings-section">
        <div class="settings-title">Alertas Financeiros</div>
        <div class="form-group">
          <label class="form-label">Me alertar quando uma categoria de gasto passar de (R$)</label>
          <input class="form-input" type="number" value="${state.config.gastoAlertaLimite}" onchange="state.config.gastoAlertaLimite=+this.value;saveData()">
        </div>
      </div>

      <div class="settings-section">
        <div class="settings-title">KPIs — Editar Indicadores</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Faturamento Total (R$)</label>
            <input class="form-input" type="number" value="${state.kpis.faturamentoTotal}" onchange="state.kpis.faturamentoTotal=+this.value;saveData()">
          </div>
          <div class="form-group">
            <label class="form-label">Lucro Líquido (R$)</label>
            <input class="form-input" type="number" value="${state.kpis.lucroLiquido}" onchange="state.kpis.lucroLiquido=+this.value;saveData()">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Novos Clientes</label>
            <input class="form-input" type="number" value="${state.kpis.novosClientes}" onchange="state.kpis.novosClientes=+this.value;saveData()">
          </div>
          <div class="form-group">
            <label class="form-label">Ticket Médio (R$)</label>
            <input class="form-input" type="number" value="${state.kpis.ticketMedio}" onchange="state.kpis.ticketMedio=+this.value;saveData()">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Delta Faturamento (%)</label>
            <input class="form-input" type="number" step="0.1" value="${state.kpis.deltaBilling}" onchange="state.kpis.deltaBilling=+this.value;saveData()">
          </div>
          <div class="form-group">
            <label class="form-label">Delta Lucro (%)</label>
            <input class="form-input" type="number" step="0.1" value="${state.kpis.deltaProfit}" onchange="state.kpis.deltaProfit=+this.value;saveData()">
          </div>
        </div>
      </div>

      <div class="settings-section">
        <div class="settings-title">Gráfico de Faturamento Mensal</div>
        ${state.faturamentoMensal.map((m, i) => `
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
            <span style="font-size:12px;color:var(--muted);width:30px">${m.mes}</span>
            <input class="form-input" type="number" value="${m.valor}" onchange="state.faturamentoMensal[${i}].valor=+this.value;saveData()">
          </div>
        `).join('')}
      </div>

      <div class="settings-section">
        <div class="settings-title">Dados</div>
        <div class="settings-row">
          <div><div class="settings-row-label">Persistência Local</div><div class="settings-row-desc">Os dados ficam salvos neste aparelho. Para usar em outro, exporte e importe o backup.</div></div>
          <span class="badge badge-green">Ativo</span>
        </div>
        <div class="settings-row">
          <div><div class="settings-row-label">Exportar Dados</div><div class="settings-row-desc">Baixar backup dos seus dados em JSON</div></div>
          <button class="btn-ghost" onclick="exportData()">Exportar</button>
        </div>
        <div class="settings-row">
          <div><div class="settings-row-label">Importar Dados</div><div class="settings-row-desc">Restaurar backup anteriormente exportado</div></div>
          <label class="btn-ghost" style="cursor:pointer">Importar <input type="file" accept=".json" style="display:none" onchange="importData(event)"></label>
        </div>
        <div class="settings-row">
          <div><div class="settings-row-label" style="color:var(--red)">Resetar Dados</div><div class="settings-row-desc">Apaga tudo e restaura dados iniciais</div></div>
          <button class="btn-ghost" style="color:var(--red);border-color:rgba(192,57,43,0.3)" onclick="resetData()">Resetar</button>
        </div>
      </div>
    </div>
  `;
}

// ══════════════════════════════════════
// MODAIS
// ══════════════════════════════════════
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('hidden'); renderModalContent(id); }
}
function closeModal(id) {
  if (id === 'modal-lancamento') editingTransacaoId = null;
  if (id === 'modal-ativo') editingAtivoId = null;
  if (id === 'modal-produto') editingProdutoId = null;
  document.getElementById(id)?.classList.add('hidden');
}
// Fecha ao clicar no overlay
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.add('hidden');
  }
});

function renderModalContent(id) {
  if (id === 'modal-lancamento') {
    if (editingTransacaoId) return;
    const now = new Date();
    const dateStr = now.toISOString().slice(0,16).replace('T', ' ');
    document.getElementById('lancamento-data').value = dateStr;
  }
}

// ── Lançamento ──
let editingTransacaoId = null;
function editTransacao(id) {
  editingTransacaoId = id;
  const t = state.transacoes.find(x => x.id === id);
  if (!t) return;
  openModal('modal-lancamento');
  document.getElementById('lancamento-desc').value = t.descricao;
  document.getElementById('lancamento-valor').value = t.valor;
  document.getElementById('lancamento-tipo').value = t.tipo;
  document.getElementById('lancamento-cat').value = t.categoria;
  document.getElementById('lancamento-data').value = t.data;
  document.getElementById('lancamento-status').value = t.status;
}

function submitLancamento() {
  const descricao = document.getElementById('lancamento-desc').value.trim();
  const valor = parseFloat(document.getElementById('lancamento-valor').value);
  const tipo  = document.getElementById('lancamento-tipo').value;
  const cat   = document.getElementById('lancamento-cat').value;
  const data  = document.getElementById('lancamento-data').value || new Date().toISOString().slice(0,16).replace('T',' ');
  const status = document.getElementById('lancamento-status').value;

  if (!descricao || !valor) { alert('Preencha descrição e valor.'); return; }

  if (editingTransacaoId) {
    const t = state.transacoes.find(x => x.id === editingTransacaoId);
    if (t) {
      t.descricao = descricao;
      t.valor = valor;
      t.tipo = tipo;
      t.data = data;
      t.status = status;
      t.categoria = cat;
    }
    editingTransacaoId = null;
  } else {
    const newId = Math.max(0, ...state.transacoes.map(t => t.id)) + 1;
    state.transacoes.unshift({ id: newId, descricao, valor, tipo, data, status, categoria: cat });

    // Atualiza saldo atual se efetivado
    if (status === 'EFETIVADO') {
      if (tipo === 'ENTRADA') state.saldoAtual += valor;
      else state.saldoAtual -= valor;
    }
  }

  // Zera form
  document.getElementById('lancamento-desc').value = '';
  document.getElementById('lancamento-valor').value = '';

  saveData();
  closeModal('modal-lancamento');
}

// ── Ativo ──
let editingAtivoId = null;
function editAtivo(id) {
  editingAtivoId = id;
  const a = state.ativos.find(x => x.id === id);
  if (!a) return;
  document.getElementById('ativo-nome').value = a.nome;
  document.getElementById('ativo-tipo').value = a.tipo;
  document.getElementById('ativo-saldo').value = a.saldo;
  document.getElementById('ativo-desc').value = a.descricao;
  openModal('modal-ativo');
}
function submitAtivo() {
  const nome = document.getElementById('ativo-nome').value.trim();
  const tipo = document.getElementById('ativo-tipo').value;
  const saldo = parseFloat(document.getElementById('ativo-saldo').value);
  const descricao = document.getElementById('ativo-desc').value.trim();
  if (!nome || isNaN(saldo)) { alert('Preencha os campos.'); return; }
  if (editingAtivoId) {
    const a = state.ativos.find(x => x.id === editingAtivoId);
    if (a) { a.nome = nome; a.tipo = tipo; a.saldo = saldo; a.descricao = descricao; }
  } else {
    const newId = Math.max(0, ...state.ativos.map(a => a.id)) + 1;
    state.ativos.push({ id: newId, nome, tipo, saldo, descricao });
  }
  editingAtivoId = null;
  // Reset form
  ['ativo-nome','ativo-tipo','ativo-saldo','ativo-desc'].forEach(id => { const el = document.getElementById(id); if(el) el.value=''; });
  saveData();
  closeModal('modal-ativo');
}
function deleteAtivo(id) {
  if (!confirm('Remover este ativo?')) return;
  state.ativos = state.ativos.filter(a => a.id !== id);
  saveData();
}

// ── Produto ──
let editingProdutoId = null;
function editProduto(id) {
  editingProdutoId = id;
  const p = state.produtos.find(x => x.id === id);
  if (!p) return;
  document.getElementById('prod-nome').value = p.nome;
  document.getElementById('prod-vendas').value = p.vendas;
  document.getElementById('prod-fat').value = p.faturamento;
  openModal('modal-produto');
}
function submitProduto() {
  const nome = document.getElementById('prod-nome').value.trim();
  const vendas = parseInt(document.getElementById('prod-vendas').value);
  const faturamento = parseFloat(document.getElementById('prod-fat').value);
  if (!nome || isNaN(vendas)) { alert('Preencha os campos.'); return; }
  if (editingProdutoId) {
    const p = state.produtos.find(x => x.id === editingProdutoId);
    if (p) { p.nome = nome; p.vendas = vendas; p.faturamento = faturamento; }
  } else {
    const newId = Math.max(0, ...state.produtos.map(p => p.id)) + 1;
    state.produtos.push({ id: newId, nome, vendas, faturamento });
  }
  editingProdutoId = null;
  ['prod-nome','prod-vendas','prod-fat'].forEach(id => { const el = document.getElementById(id); if(el) el.value=''; });
  saveData();
  closeModal('modal-produto');
}
function deleteProduto(id) {
  if (!confirm('Remover produto?')) return;
  state.produtos = state.produtos.filter(p => p.id !== id);
  saveData();
}
function deleteTransacao(id) {
  if (!confirm('Remover movimentação?')) return;
  state.transacoes = state.transacoes.filter(t => t.id !== id);
  saveData();
}

// ── Dados ──
function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'monolith-backup-' + new Date().toISOString().slice(0,10) + '.json';
  a.click();
}
function importData(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = evt => {
    try {
      state = mergeData(JSON.parse(evt.target.result));
      saveData();
      alert('Dados importados com sucesso.');
    } catch { alert('Arquivo inválido.'); }
  };
  reader.readAsText(file);
}
function resetData() {
  if (!confirm('ATENÇÃO: Esta ação apaga todos os dados. Continuar?')) return;
  state = mergeData(JSON.parse(JSON.stringify(defaultData)));
  saveData();
}

// ══════════════════════════════════════
// GRÁFICOS (canvas puro)
// ══════════════════════════════════════
function drawLineChart(canvasId, data) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';
  ctx.scale(dpr, dpr);

  const W = rect.width, H = rect.height;
  const pad = { top: 20, right: 20, bottom: 30, left: 54 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top - pad.bottom;

  const values = data.map(d => d.valor);
  const maxV = Math.max(...values) * 1.1;
  const minV = 0;

  ctx.clearRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + chartH - (i / 4) * chartH;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + chartW, y); ctx.stroke();
    // Labels
    const val = minV + (maxV - minV) * (i / 4);
    ctx.fillStyle = 'rgba(107,107,114,0.8)';
    ctx.font = '10px Inter';
    ctx.textAlign = 'right';
    ctx.fillText(fmtShort(val), pad.left - 6, y + 3);
  }

  // Points
  const pts = data.map((d, i) => ({
    x: pad.left + (i / (data.length - 1)) * chartW,
    y: pad.top + chartH - ((d.valor - minV) / (maxV - minV)) * chartH
  }));

  // Gradient fill
  const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + chartH);
  grad.addColorStop(0, 'rgba(212,175,55,0.18)');
  grad.addColorStop(1, 'rgba(212,175,55,0)');
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pad.top + chartH);
  pts.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.lineTo(pts[pts.length-1].x, pad.top + chartH);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.stroke();

  // Dots
  pts.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#D4AF37';
    ctx.fill();
    ctx.strokeStyle = '#09090B';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // X labels
  ctx.fillStyle = 'rgba(107,107,114,0.8)';
  ctx.font = '10px Inter';
  ctx.textAlign = 'center';
  data.forEach((d, i) => {
    ctx.fillText(d.mes, pts[i].x, pad.top + chartH + 18);
  });
}

function drawDonut(canvasId, data) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 140;
  canvas.width = size * (window.devicePixelRatio||1);
  canvas.height = size * (window.devicePixelRatio||1);
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';
  ctx.scale(window.devicePixelRatio||1, window.devicePixelRatio||1);

  const total = data.reduce((a, d) => a + d.percentual, 0);
  const cx = size/2, cy = size/2, r = 52, inner = 34;
  let angle = -Math.PI/2;
  data.forEach(d => {
    const slice = (d.percentual / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + slice);
    ctx.closePath();
    ctx.fillStyle = d.cor;
    ctx.fill();
    angle += slice;
  });
  // Hole
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#0f0f11';
  ctx.fill();
  // Center text
  ctx.fillStyle = 'rgba(240,240,240,0.7)';
  ctx.font = '500 10px Inter';
  ctx.textAlign = 'center';
  ctx.fillText('Total', cx, cy - 4);
  ctx.fillStyle = '#D4AF37';
  ctx.font = '600 11px Inter';
  ctx.fillText(fmtShort(state.kpis.faturamentoTotal), cx, cy + 10);
}

function drawCashflowChart(canvasId, transacoes) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';
  ctx.scale(dpr, dpr);
  const W = rect.width, H = rect.height;

  // Mini entradas vs saídas nos últimos 7 lançamentos
  const slices = transacoes.slice(0, 7).reverse();
  const valores = slices.map(t => t.tipo === 'ENTRADA' ? t.valor : -t.valor);
  const maxV = Math.max(...valores.map(Math.abs)) * 1.3;

  ctx.clearRect(0, 0, W, H);

  // Smooth spline simples
  const pts = valores.map((v, i) => ({
    x: (i / (valores.length - 1)) * W,
    y: H/2 - (v / maxV) * (H / 2 - 10)
  }));

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, 'rgba(212,175,55,0.15)');
  grad.addColorStop(1, 'rgba(212,175,55,0)');
  ctx.beginPath();
  ctx.moveTo(0, H);
  pts.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.lineTo(W, H);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 1.5;
  ctx.lineJoin = 'round';
  pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.stroke();

  pts.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#D4AF37';
    ctx.fill();
  });
}

// ══════════════════════════════════════
// START
// ══════════════════════════════════════
document.addEventListener('DOMContentLoaded', initAuth);
window.addEventListener('resize', () => { if (currentPage) renderPage(currentPage); });
