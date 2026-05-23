// ── Data ──────────────────────────────────────────────────────────

const pedidos = [
  { id: '#PD-4821', cli: 'Empresa Alpha Ltda', prod: 'Licença Pro',    val: 'R$ 3.200', status: 'Aprovado',  data: '18/05/2026' },
  { id: '#PD-4820', cli: 'Beta Soluções S.A.', prod: 'Consultoria',    val: 'R$ 890',   status: 'Pendente',  data: '18/05/2026' },
  { id: '#PD-4819', cli: 'Gamma Tech',          prod: 'Suporte Anual',  val: 'R$ 5.640', status: 'Aprovado',  data: '17/05/2026' },
  { id: '#PD-4818', cli: 'Delta Corp',          prod: 'Treinamento',    val: 'R$ 1.100', status: 'Cancelado', data: '17/05/2026' },
  { id: '#PD-4817', cli: 'Epsilon Ltda',        prod: 'Licença Básica', val: 'R$ 480',   status: 'Aprovado',  data: '16/05/2026' },
  { id: '#PD-4816', cli: 'Zeta Indústrias',     prod: 'Integração API', val: 'R$ 7.200', status: 'Pendente',  data: '16/05/2026' },
  { id: '#PD-4815', cli: 'Eta Varejo',          prod: 'Módulo Fiscal',  val: 'R$ 2.100', status: 'Aprovado',  data: '15/05/2026' },
  { id: '#PD-4814', cli: 'Theta Serviços',      prod: 'Setup Inicial',  val: 'R$ 950',   status: 'Pendente',  data: '15/05/2026' },
];

const clientes = [
  { nome: 'Empresa Alpha Ltda', doc: '12.345.678/0001-90', email: 'contato@alpha.com.br',   cidade: 'São Paulo',      ped: 12, total: 'R$ 38.400' },
  { nome: 'Beta Soluções S.A.', doc: '98.765.432/0001-11', email: 'financeiro@beta.com.br', cidade: 'Rio de Janeiro', ped:  7, total: 'R$ 14.200' },
  { nome: 'Gamma Tech',         doc: '11.222.333/0001-44', email: 'compras@gamma.tech',     cidade: 'Belo Horizonte', ped: 19, total: 'R$ 62.100' },
  { nome: 'Delta Corp',         doc: '55.666.777/0001-88', email: 'delta@corp.com.br',      cidade: 'Curitiba',       ped:  4, total: 'R$ 9.800'  },
  { nome: 'Epsilon Ltda',       doc: '33.444.555/0001-22', email: 'ep@epsilon.com.br',      cidade: 'Porto Alegre',   ped:  8, total: 'R$ 21.600' },
  { nome: 'Zeta Indústrias',    doc: '77.888.999/0001-66', email: 'zeta@industrias.com',    cidade: 'Campinas',       ped:  3, total: 'R$ 7.200'  },
];

const notifs = [
  { icon: 'invoice', bg: 'rgba(0,200,122,0.10)',  color: '#00C87A', msg: 'Pedido #PD-4821 aprovado automaticamente.',             time: 'Há 5 minutos', unread: true  },
  { icon: 'alert',   bg: 'rgba(250,199,117,0.10)',color: '#FAC775', msg: 'Pedido #PD-4820 aguarda aprovação manual há 2 horas.',  time: 'Há 2 horas',   unread: true  },
  { icon: 'users',   bg: 'rgba(0,153,238,0.10)',  color: '#0099EE', msg: 'Novo cliente Zeta Indústrias cadastrado.',              time: 'Há 4 horas',   unread: true  },
  { icon: 'trend',   bg: 'rgba(0,200,122,0.10)',  color: '#00C87A', msg: 'Meta de vendas de abril atingida: 102%.',              time: 'Ontem',        unread: true  },
  { icon: 'x',       bg: 'rgba(226,75,74,0.10)',  color: '#E24B4A', msg: 'Pedido #PD-4818 foi cancelado pelo cliente.',          time: 'Ontem',        unread: false },
  { icon: 'bell',    bg: 'rgba(74,88,120,0.15)',  color: '#4A5878', msg: 'Relatório mensal de vendas disponível para download.', time: '14/05/2026',   unread: false },
];

// ── Helpers ───────────────────────────────────────────────────────

function statusClass(s) {
  return s === 'Aprovado' ? 's-ok' : s === 'Pendente' ? 's-pend' : 's-canc';
}

const ICONS = {
  invoice: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="8" y1="13" x2="16" y2="13"/>`,
  alert:   `<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>`,
  users:   `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
  trend:   `<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
            <polyline points="16 7 22 7 22 13"/>`,
  x:       `<line x1="18" y1="6"  x2="6"  y2="18"/>
            <line x1="6"  y1="6"  x2="18" y2="18"/>`,
  bell:    `<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>`,
};

function iconSVG(type) {
  return `<svg viewBox="0 0 24 24" style="width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;">${ICONS[type] ?? ''}</svg>`;
}

// ── Render ────────────────────────────────────────────────────────

function renderDashTbl() {
  document.getElementById('dash-tbl-body').innerHTML = pedidos.slice(0, 5).map(p => `
    <tr>
      <td class="cell-id">${p.id}</td>
      <td class="cell-name">${p.cli}</td>
      <td class="cell-name">${p.val}</td>
      <td><span class="status ${statusClass(p.status)}">${p.status}</span></td>
      <td class="cell-muted">${p.data}</td>
    </tr>`).join('');
}

function renderPedTbl(filter) {
  const list = (!filter || filter === 'Todos')
    ? pedidos
    : pedidos.filter(p => p.status === filter);

  document.getElementById('ped-tbl-body').innerHTML = list.map(p => `
    <tr>
      <td class="cell-id">${p.id}</td>
      <td class="cell-name">${p.cli}</td>
      <td class="cell-sub">${p.prod}</td>
      <td class="cell-name">${p.val}</td>
      <td><span class="status ${statusClass(p.status)}">${p.status}</span></td>
      <td class="cell-muted">${p.data}</td>
    </tr>`).join('');
}

function renderCliTbl() {
  document.getElementById('cli-tbl-body').innerHTML = clientes.map(c => `
    <tr>
      <td class="cell-name">${c.nome}</td>
      <td class="cell-muted">${c.email}</td>
      <td class="cell-sub">${c.cidade}</td>
      <td>${c.ped}</td>
      <td class="cell-amount">${c.total}</td>
    </tr>`).join('');
}

function renderNotifs() {
  document.getElementById('notif-list').innerHTML = notifs.map(n => `
    <div class="notif-item">
      <div class="notif-ic" style="background:${n.bg};color:${n.color};">${iconSVG(n.icon)}</div>
      <div class="notif-body">
        <div class="notif-msg">${n.msg}</div>
        <div class="notif-time">${n.time}</div>
      </div>
      ${n.unread ? '<div class="notif-unread"></div>' : ''}
    </div>`).join('');
}

function renderBars() {
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai'];
  const vals   = [62, 78, 55, 90, 84];
  const maxV   = Math.max(...vals);
  const last   = months.length - 1;

  document.getElementById('bar-chart').innerHTML = months.map((m, i) => `
    <div class="bar-col">
      <div class="bar"
           style="height:${Math.round((vals[i] / maxV) * 100)}%;background:${i === last ? 'var(--green)' : 'var(--border2)'};"
           title="R$ ${vals[i]}k"></div>
      <div class="bar-lbl">${m}</div>
    </div>`).join('');
}

function renderDonut() {
  new Chart(document.getElementById('donut').getContext('2d'), {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [42, 31, 18, 9],
        backgroundColor: ['#00C87A', '#0099EE', '#FAC775', '#283048'],
        borderWidth: 0,
        hoverOffset: 4,
      }],
    },
    options: {
      cutout: '72%',
      responsive: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => `${ctx.parsed}%` } },
      },
    },
  });
}

// ── Navigation ────────────────────────────────────────────────────

const TITLES = {
  dashboard:       'Dashboard',
  pedidos:         'Pedidos',
  clientes:        'Clientes',
  novopedido:      'Novo pedido',
  novocliente:     'Novo cliente',
  'radar-novabusca': 'Radar — Nova busca',
  'radar-pedido':    'Radar — Buscar por pedido',
  'radar-salvas':    'Radar — Buscas salvas',
  'radar-alertas':   'Radar — Alertas',
  notificacoes:    'Notificações',
};

function navigate(el) {
  const screen = el.dataset.screen;
  if (!screen) return;

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(`s-${screen}`).classList.add('active');
  document.getElementById('tb-title').textContent = TITLES[screen] ?? '';

  document.querySelectorAll('.sb-item').forEach(i => i.classList.remove('active'));
  document.querySelector(`.sb-item[data-screen="${screen}"]`)?.classList.add('active');
}

// ── Event handlers ────────────────────────────────────────────────

function filtrar(btn, filter) {
  document.querySelectorAll('.filt-btn').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderPedTbl(filter);
}

function clearNotifs() {
  notifs.forEach(n => n.unread = false);
  renderNotifs();
  document.querySelectorAll('.notif-dot, .sb-badge').forEach(el => el.style.display = 'none');
}

// ── Radar: dados mock ─────────────────────────────────────────────

const buscasSalvas = [
  { desc: 'SUV automático até R$ 90k, flex, SP',         criada: '20/05/2026', resultados: 8,  status: 'Ativo'   },
  { desc: 'Sedan até R$ 60k, câmbio automático',         criada: '18/05/2026', resultados: 14, status: 'Ativo'   },
  { desc: 'Hatch até 50.000 km, até R$ 45k',             criada: '15/05/2026', resultados: 6,  status: 'Pausada' },
  { desc: 'Picape diesel 4x4, financiamento aceito',     criada: '10/05/2026', resultados: 3,  status: 'Ativo'   },
];

const alertas = [
  { nome: 'SUV até R$ 90k',         criterio: 'Tipo: SUV • Valor ≤ R$ 90k • SP',          ultimo: 'Há 22 min', status: 'Ativo'    },
  { nome: 'Sedan automático',        criterio: 'Tipo: Sedan • Câmbio: Automático',          ultimo: 'Há 3h',     status: 'Ativo'    },
  { nome: 'Elétrico ou Híbrido',     criterio: 'Combustível: Elétrico ou Híbrido',          ultimo: 'Ontem',     status: 'Ativo'    },
  { nome: 'Picape diesel',           criterio: 'Tipo: Picape • Combustível: Diesel',         ultimo: '18/05/2026', status: 'Pausado'  },
];

function renderSalvasTbl() {
  document.getElementById('salvas-tbl-body').innerHTML = buscasSalvas.map(b => `
    <tr>
      <td class="cell-name">${b.desc}</td>
      <td class="cell-muted">${b.criada}</td>
      <td>${b.resultados}</td>
      <td><span class="status ${b.status === 'Ativo' ? 's-ok' : 's-pend'}">${b.status}</span></td>
    </tr>`).join('');
}

function renderAlertasTbl() {
  document.getElementById('alertas-tbl-body').innerHTML = alertas.map(a => `
    <tr>
      <td class="cell-name">${a.nome}</td>
      <td class="cell-sub">${a.criterio}</td>
      <td class="cell-muted">${a.ultimo}</td>
      <td><span class="status ${a.status === 'Ativo' ? 's-ok' : 's-pend'}">${a.status}</span></td>
    </tr>`).join('');
}

// ── Radar: ações ──────────────────────────────────────────────────

function preencherBuscaIA(btn) {
  document.getElementById('ia-busca-inp').value = btn.textContent;
}

function executarBuscaIA() {
  const termo = document.getElementById('ia-busca-inp').value.trim();
  if (!termo) return;
  document.getElementById('ia-resultado').innerHTML = `
    <div class="tbl-wrap">
      <div class="tbl-hd"><span class="card-title">Pedidos compatíveis com a busca</span><span class="cell-muted" style="font-size:11px;">IA • ${pedidos.length} pedidos analisados</span></div>
      <table>
        <thead><tr>
          <th style="width:90px;">Pedido</th><th>Cliente</th>
          <th style="width:130px;">Solicitação</th>
          <th style="width:100px;">Status</th><th style="width:110px;">Data</th>
        </tr></thead>
        <tbody>${pedidos.slice(0, 4).map(p => `
          <tr>
            <td class="cell-id">${p.id}</td>
            <td class="cell-name">${p.cli}</td>
            <td class="cell-sub">${p.prod}</td>
            <td><span class="status ${statusClass(p.status)}">${p.status}</span></td>
            <td class="cell-muted">${p.data}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function executarBuscaPedido() {
  const termo = document.getElementById('busca-pedido-inp').value.trim().toLowerCase();
  if (!termo) return;
  const lista = pedidos.filter(p =>
    p.id.toLowerCase().includes(termo) ||
    p.cli.toLowerCase().includes(termo)
  );
  const el = document.getElementById('busca-pedido-resultado');
  if (!lista.length) {
    el.innerHTML = `<div class="empty"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>Nenhum pedido encontrado para "<strong>${termo}</strong>".</div>`;
    return;
  }
  el.innerHTML = `
    <div class="tbl-wrap">
      <div class="tbl-hd"><span class="card-title">Resultados encontrados</span><span class="cell-muted" style="font-size:11px;">${lista.length} pedido(s)</span></div>
      <table>
        <thead><tr>
          <th style="width:90px;">Pedido</th><th>Cliente</th>
          <th style="width:130px;">Produto</th>
          <th style="width:100px;">Valor</th>
          <th style="width:100px;">Status</th><th style="width:110px;">Data</th>
        </tr></thead>
        <tbody>${lista.map(p => `
          <tr>
            <td class="cell-id">${p.id}</td>
            <td class="cell-name">${p.cli}</td>
            <td class="cell-sub">${p.prod}</td>
            <td class="cell-name">${p.val}</td>
            <td><span class="status ${statusClass(p.status)}">${p.status}</span></td>
            <td class="cell-muted">${p.data}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

// ── Cidades por estado ────────────────────────────────────────────

const CIDADES = {
  AC: ['Rio Branco','Cruzeiro do Sul','Sena Madureira','Tarauacá','Feijó'],
  AL: ['Maceió','Arapiraca','Palmeira dos Índios','Rio Largo','Penedo','União dos Palmares'],
  AP: ['Macapá','Santana','Laranjal do Jari','Oiapoque','Mazagão'],
  AM: ['Manaus','Parintins','Itacoatiara','Manacapuru','Coari','Tefé'],
  BA: ['Salvador','Feira de Santana','Vitória da Conquista','Camaçari','Juazeiro','Ilhéus','Itabuna','Lauro de Freitas','Barreiras','Jequié'],
  CE: ['Fortaleza','Caucaia','Juazeiro do Norte','Maracanaú','Sobral','Crato','Iguatu','Maranguape'],
  DF: ['Brasília','Ceilândia','Taguatinga','Samambaia','Planaltina','Gama'],
  ES: ['Vitória','Serra','Vila Velha','Cariacica','Cachoeiro de Itapemirim','Linhares','São Mateus'],
  GO: ['Goiânia','Aparecida de Goiânia','Anápolis','Rio Verde','Luziânia','Águas Lindas de Goiás','Trindade','Formosa'],
  MA: ['São Luís','Imperatriz','São José de Ribamar','Timon','Caxias','Codó','Paço do Lumiar','Açailândia'],
  MT: ['Cuiabá','Várzea Grande','Rondonópolis','Sinop','Tangará da Serra','Cáceres','Sorriso','Lucas do Rio Verde'],
  MS: ['Campo Grande','Dourados','Três Lagoas','Corumbá','Ponta Porã','Naviraí','Nova Andradina'],
  MG: ['Belo Horizonte','Uberlândia','Contagem','Juiz de Fora','Betim','Montes Claros','Ribeirão das Neves','Uberaba','Governador Valadares','Ipatinga','Sete Lagoas','Divinópolis','Santa Luzia'],
  PA: ['Belém','Ananindeua','Santarém','Marabá','Parauapebas','Castanhal','Abaetetuba','Cametá','Altamira'],
  PB: ['João Pessoa','Campina Grande','Santa Rita','Patos','Bayeux','Sousa','Cajazeiras','Cabedelo'],
  PR: ['Curitiba','Londrina','Maringá','Ponta Grossa','Cascavel','São José dos Pinhais','Foz do Iguaçu','Colombo','Guarapuava','Paranaguá','Araucária'],
  PE: ['Recife','Caruaru','Olinda','Petrolina','Paulista','Jaboatão dos Guararapes','Cabo de Santo Agostinho','Camaragibe','Garanhuns'],
  PI: ['Teresina','Parnaíba','Picos','Piripiri','Floriano','Campo Maior'],
  RJ: ['Rio de Janeiro','São Gonçalo','Duque de Caxias','Nova Iguaçu','Niterói','Belford Roxo','São João de Meriti','Campos dos Goytacazes','Petrópolis','Volta Redonda','Macaé','Itaboraí'],
  RN: ['Natal','Mossoró','Parnamirim','São Gonçalo do Amarante','Ceará-Mirim','Caicó','Currais Novos'],
  RS: ['Porto Alegre','Caxias do Sul','Pelotas','Canoas','Santa Maria','Gravataí','Viamão','Novo Hamburgo','São Leopoldo','Rio Grande','Alvorada','Passo Fundo','Sapucaia do Sul'],
  RO: ['Porto Velho','Ji-Paraná','Ariquemes','Vilhena','Cacoal','Jaru','Guajará-Mirim'],
  RR: ['Boa Vista','Rorainópolis','Caracaraí','Alto Alegre','Mucajaí'],
  SC: ['Florianópolis','Joinville','Blumenau','São José','Chapecó','Criciúma','Itajaí','Jaraguá do Sul','Palhoça','Lages','Balneário Camboriú'],
  SP: ['São Paulo','Guarulhos','Campinas','São Bernardo do Campo','Santo André','São José dos Campos','Osasco','Ribeirão Preto','Sorocaba','Mauá','São José do Rio Preto','Santos','Mogi das Cruzes','Diadema','Jundiaí','Piracicaba','Carapicuíba','Bauru','São Vicente','Itaquaquecetuba','Guarujá','Franca','Limeira','Praia Grande','Suzano'],
  SE: ['Aracaju','Nossa Senhora do Socorro','Lagarto','Itabaiana','São Cristóvão','Estância'],
  TO: ['Palmas','Araguaína','Gurupi','Porto Nacional','Paraíso do Tocantins','Colinas do Tocantins'],
};

function carregarCidades(estado) {
  const sel = document.getElementById('sel-cidade');
  if (!estado) {
    sel.innerHTML = '<option value="">Selecione o estado primeiro</option>';
    return;
  }
  const lista = CIDADES[estado] || [];
  sel.innerHTML = '<option value="">Selecionar cidade...</option>' +
    lista.map(c => `<option>${c}</option>`).join('');
}

// ── Busca de cliente (Novo Pedido) ────────────────────────────────

function buscarCliente(termo) {
  const t = termo.trim().toLowerCase();
  if (!t) return;
  const match = clientes.find(c =>
    c.nome.toLowerCase().includes(t) ||
    c.doc.replace(/\D/g, '').includes(t.replace(/\D/g, ''))
  );
  if (match) {
    document.getElementById('campo-cliente').value = match.nome;
    document.getElementById('campo-doc').value = match.doc;
  }
}

// ── Init ──────────────────────────────────────────────────────────

renderDashTbl();
renderPedTbl();
renderCliTbl();
renderNotifs();
renderBars();
renderDonut();
renderSalvasTbl();
renderAlertasTbl();
