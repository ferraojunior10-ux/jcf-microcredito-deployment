import {
  type Database, loadData, resetData, createClient, createApplication, decideApplication,
  registerPayment, findClient, totals, money, shortMoney, dateLabel,
} from './data.js';

let db: Database = loadData();
let route = 'dashboard';
let query = '';
let page = 1;
let mobileOpen = false;
const root = document.getElementById('app');
if (!root) throw new Error('O elemento raiz da aplicação não foi encontrado.');

const escapeHTML = (v: unknown) => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch] ?? ch);
const icons: Record<string, string> = {
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  clients: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  clipboard: '<rect x="8" y="4" width="8" height="4" rx="1"/><path d="M8 6H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3M8 13h8M8 17h5"/>',
  loans: '<rect x="2" y="6" width="20" height="14" rx="3"/><path d="M2 11h20M17 15h2"/>',
  wallet: '<rect x="2" y="5" width="20" height="16" rx="3"/><path d="M2 9h20M17 15h2"/>',
  overdue: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  document: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  chart: '<path d="M3 3v18h18M7 16l5-5 4 3 5-7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-2 2-.06-.06A1.65 1.65 0 0 0 16 18.5l-.4.2-.2 2.3h-3l-.2-2.3-.4-.2a1.65 1.65 0 0 0-1.73.32l-.06.06-2-2 .06-.06A1.65 1.65 0 0 0 8.4 15l-.2-.4L6 14.4v-3l2.2-.2.2-.4a1.65 1.65 0 0 0-.33-1.82l-.06-.06 2-2 .06.06A1.65 1.65 0 0 0 11.8 7l.4-.2.2-2.3h3l.2 2.3.4.2a1.65 1.65 0 0 0 1.73-.32l.06-.06 2 2-.06.06A1.65 1.65 0 0 0 19.4 10l.2.4 2.2.2v3l-2.2.2z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  alert: '<path d="m12 3 10 18H2L12 3zM12 9v5M12 18h.01"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',
  activity: '<path d="M2 12h5l3-7 4 14 3-7h5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 11h18"/>',
  money: '<circle cx="12" cy="12" r="10"/><path d="M15 8c-1-1-5-2-6 1-2 4 6 2 6 6-1 3-5 3-7 1M12 5v14"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  users: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M19 8h3M20.5 6.5v3"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7l10-5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-7M3 4v5h5"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.5 9a3 3 0 0 1 6 0c0 2-3 2-3 5M12 18h.01"/>',
};
function icon(name: string, size = 19, extra = ''): string { return `<svg class="icon ${extra}" xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] ?? icons.document}</svg>`; }
const groups = [
  { label: 'PRINCIPAL', pages: [['dashboard','Visão geral','dashboard'], ['clientes','Clientes','clients'], ['solicitacoes','Solicitações','clipboard'], ['emprestimos','Empréstimos','loans']] },
  { label: 'FINANCEIRO', pages: [['pagamentos','Pagamentos','wallet'], ['cobrancas','Cobranças','overdue'], ['garantias','Garantias','shield'], ['contratos','Contratos','document']] },
  { label: 'INTELIGÊNCIA', pages: [['relatorios','Relatórios','chart'], ['utilizadores','Equipa & acessos','users'], ['definicoes','Definições','gear']] },
] as const;
const pageText: Record<string, [string, string]> = {
  dashboard: ['Painel de controlo', 'Acompanhe a saúde da carteira e as operações de crédito.'],
  clientes: ['Gestão de clientes', 'Consulte e organize os registos da carteira de clientes.'],
  solicitacoes: ['Solicitações de crédito', 'Analise pedidos e acompanhe o processo de aprovação.'],
  emprestimos: ['Carteira de empréstimos', 'Consulte operações, saldos e prazos de pagamento.'],
  pagamentos: ['Pagamentos', 'Registos de movimentos e amortizações demonstrativas.'],
  cobrancas: ['Gestão de cobranças', 'Identifique créditos com atrasos e acompanhe os saldos.'],
  garantias: ['Garantias', 'Vista ilustrativa das garantias ligadas a empréstimos.'],
  contratos: ['Contratos', 'Acompanhe os estados documentais simulados.'],
  relatorios: ['Relatórios', 'Indicadores e exportação de dados demonstrativos.'],
  utilizadores: ['Equipa & acessos', 'Perfis ilustrativos — sem autenticação real.'],
  definicoes: ['Definições', 'Informações e ferramentas do ambiente demonstrativo.'],
};
const status = (s: string) => `<span class="badge ${/atraso|Rejeitada|Vencido/.test(s) ? 'red' : /análise|Pendente|Pendente de/.test(s) ? 'amber' : /Liquidado/.test(s) ? 'neutral' : 'green'}"><i></i>${escapeHTML(s)}</span>`;
const avatar = (name: string) => `<span class="person-avatar">${escapeHTML(name.trim().split(' ').slice(0, 2).map(p => p[0]).join('').toUpperCase())}</span>`;
const lookup = (id: string) => findClient(db, id)?.name ?? 'Cliente não encontrado';
const filterRows = <T>(rows: T[], search: (r: T) => string): T[] => rows.filter(row => search(row).toLowerCase().includes(query.trim().toLowerCase()));

function layout(): string {
  const [heading, subtitle] = pageText[route] ?? pageText.dashboard;
  const today = new Intl.DateTimeFormat('pt-MZ', { day:'2-digit', month:'long', year:'numeric' }).format(new Date());
  return `<div class="shell">
    <aside class="sidebar ${mobileOpen ? 'is-open' : ''}">
      <div class="brand"><div class="brand-logo"><span>J</span></div><div class="brand-text"><strong>JCF<span>.</span> <small>MICROCRÉDITO</small></strong><em>Plataforma de gestão</em></div><button type="button" class="sidebar-close" data-action="close-menu" aria-label="Fechar menu">${icon('close')}</button></div>
      <div class="workspace"><span class="workspace-letter">J</span><span><strong>JCF Microcrédito</strong><small>Área de trabalho</small></span><span class="workspace-chevron">⌄</span></div>
      <nav class="navigation" aria-label="Navegação principal">${groups.map(g => `<div class="nav-group"><span class="nav-title">${g.label}</span>${g.pages.map(([id,label,ic]) => `<a href="#/${id}" class="nav-link ${route === id ? 'selected' : ''}" ${route === id ? 'aria-current="page"' : ''}>${icon(ic, 18)}<span>${label}</span>${id === 'solicitacoes' && db.applications.some(a => a.status === 'Em análise') ? `<span class="nav-count">${db.applications.filter(a => a.status === 'Em análise').length}</span>` : ''}</a>`).join('')}</div>`).join('')}</nav>
      <div class="sidebar-bottom"><div class="support-card"><div class="support-icon">${icon('shield', 20)}</div><strong>Ambiente de demonstração</strong><p>Explore os módulos com dados fictícios e sem ligação bancária.</p><span>VERSÃO 1.0 DEMO</span></div><div class="sidebar-copyright">© 2026 JCF Microcrédito</div></div>
    </aside>
    ${mobileOpen ? '<button class="mobile-overlay" data-action="close-menu" aria-label="Fechar navegação"></button>' : ''}
    <div class="content-wrap"><header class="topbar"><div class="topbar-left"><button class="hamburger icon-button" data-action="toggle-menu" aria-label="Abrir menu">${icon('menu',22)}</button><span class="breadcrumb">Plataforma <span>/</span> <b>${heading}</b></span></div><div class="topbar-right"><span class="top-date">${icon('calendar',16)} ${today}</span><span class="vertical-line"></span><button class="icon-button notification" data-action="show-activities" title="Atividades recentes" aria-label="Ver atividades">${icon('bell',19)}<i></i></button><div class="profile"><span class="profile-avatar">AD</span><div><strong>Administrador</strong><small>Conta demonstrativa</small></div><span class="profile-chevron">⌄</span></div></div></header>
    <div class="demo-strip">${icon('alert',15)} <span><strong>Modo de demonstração:</strong> não introduza dados reais de clientes. As alterações ficam apenas neste navegador, sem transações reais.</span></div>
    <main class="page"><div class="page-title"><div><div class="eyebrow">JCF FINANCE • ÁREA ADMINISTRATIVA</div><h1>${heading}</h1><p>${subtitle}</p></div><div class="page-title-actions">${pageAction()}</div></div>
      ${route !== 'dashboard' && route !== 'definicoes' ? `<div class="toolbar"><div class="search-input">${icon('search',18)}<input id="global-search" type="search" placeholder="Pesquisar registos..." aria-label="Pesquisar registos" value="${escapeHTML(query)}" autocomplete="off"/><kbd>⌘ K</kbd></div><span class="toolbar-label">Resultados atualizados automaticamente</span></div>` : ''}
      <div id="view">${renderView()}</div>
      <footer class="footer"><span>© JCF Microcrédito · Interface demonstrativa</span><span>${icon('shield',14)} Sem dados bancários reais</span></footer>
    </main></div><div id="modal-root"></div><div id="toast-root" aria-live="polite"></div></div>`;
}
function pageAction(): string {
  if (route === 'clientes') return `<button class="btn btn-primary" data-action="new-client">${icon('plus',17)} Novo cliente</button>`;
  if (route === 'solicitacoes') return `<button class="btn btn-primary" data-action="new-application">${icon('plus',17)} Nova solicitação</button>`;
  if (route === 'pagamentos' || route === 'emprestimos') return `<button class="btn btn-primary" data-action="new-payment">${icon('plus',17)} Registar pagamento</button>`;
  if (route === 'dashboard') return `<button class="btn btn-primary" data-action="new-application">${icon('plus',17)} Nova solicitação</button>`;
  if (route === 'relatorios') return `<button class="btn btn-primary" data-action="export-report">${icon('download',17)} Exportar CSV</button>`;
  return `<span class="readonly-tag">${icon('shield',15)} Visualização demonstrativa</span>`;
}
function statCard(label: string, value: string, note: string, iconName: string, tone: string): string { return `<article class="stat-card"><div class="stat-top"><span class="stat-label">${label}</span><span class="stat-icon ${tone}">${icon(iconName,22)}</span></div><strong class="stat-number">${value}</strong><div class="stat-note"><span class="note-dot"></span>${note}</div></article>`; }
function chartMarkup(): string {
  const months = Array.from({length:7}, (_, i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 6 + i); return d; });
  const points = months.map(d => {
    const ym = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
    const received = db.payments.filter(p => p.date.startsWith(ym)).reduce((a,p) => a+p.amount,0);
    const lent = db.loans.filter(l => l.startDate.startsWith(ym)).reduce((a,l) => a+l.principal,0);
    return { label: new Intl.DateTimeFormat('pt-MZ',{month:'short'}).format(d).replace('.',''), received, lent };
  });
  const max = Math.max(100000, ...points.flatMap(x => [x.received, x.lent]));
  const x = (i:number) => 42 + i * 91;
  const y = (v:number) => 226 - v/max * 173;
  const line = points.map((p,i) => `${i===0?'M':'L'} ${x(i)} ${y(p.received).toFixed(2)}`).join(' ');
  const fill = `${line} L ${x(points.length-1)} 228 L ${x(0)} 228 Z`;
  const grid = [0,.25,.5,.75,1].map(t => `<line x1="42" y1="${y(max*t)}" x2="595" y2="${y(max*t)}" stroke="#e7edf0" stroke-dasharray="4 5"/><text x="32" y="${y(max*t)+4}" text-anchor="end" class="chart-axis">${t===0?'0':shortMoney(max*t)}</text>`).join('');
  const bars = points.map((p,i)=> `<rect x="${x(i)-16}" y="${y(p.lent)}" width="32" height="${Math.max(0,226-y(p.lent))}" rx="5" fill="#d8ece7"/>`).join('');
  const labels = points.map((p,i) => `<text x="${x(i)}" y="256" text-anchor="middle" class="chart-axis month-axis">${escapeHTML(p.label)}</text>`).join('');
  return `<svg class="line-chart" viewBox="0 0 625 276" role="img" aria-label="Gráfico demonstrativo de pagamentos e crédito concedido nos últimos sete meses"><defs><linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1baa8e" stop-opacity=".22"/><stop offset="1" stop-color="#1baa8e" stop-opacity="0"/></linearGradient></defs>${grid}${bars}<path d="${fill}" fill="url(#chart-gradient)"/><path d="${line}" fill="none" stroke="#119b7d" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>${points.map((p,i)=> `<circle cx="${x(i)}" cy="${y(p.received)}" r="4" fill="#fff" stroke="#119b7d" stroke-width="2.8"/>`).join('')}${labels}</svg>`;
}
function creditPortfolio(): string {
  const all = db.loans.length || 1;
  const active = db.loans.filter(l=>l.status==='Ativo').length;
  const late = db.loans.filter(l=>l.status==='Em atraso').length;
  const closed = db.loans.filter(l=>l.status==='Liquidado').length;
  const percent = (n:number) => Math.round(n/all*100);
  return `<div class="portfolio-ring" style="--pct-active:${percent(active)}%;--pct-late:${percent(active+late)}%"><div><span>Carteira</span><strong>${all}</strong><small>operações</small></div></div><div class="portfolio-legend"><div><span><i style="background:#16ad8b"></i> Em dia</span><b>${active} <small>(${percent(active)}%)</small></b></div><div><span><i style="background:#f2ae52"></i> Em atraso</span><b>${late} <small>(${percent(late)}%)</small></b></div><div><span><i style="background:#d8e0e8"></i> Liquidados</span><b>${closed} <small>(${percent(closed)}%)</small></b></div></div>`;
}
function dashboard(): string {
  const t = totals(db);
  const recents = [...db.loans].sort((a,b)=>b.startDate.localeCompare(a.startDate)).slice(0,5);
  return `<div class="welcome-card"><div class="welcome-content"><span class="welcome-tag">${icon('activity',15)} RESUMO OPERACIONAL</span><h2>Bom dia, Administrador <span>✦</span></h2><p>Uma visão clara do teu negócio, num único lugar.<br/>Acompanha clientes, crédito e resultados da JCF.</p><button class="welcome-button" data-action="new-client">${icon('plus',16)} Adicionar cliente ${icon('arrow',15)}</button></div><div class="welcome-art"><div class="art-circle art-circle-one"></div><div class="art-circle art-circle-two"></div><div class="art-card art-card-back">${icon('chart',26)} <span>Visão financeira</span></div><div class="art-card art-card-front"><span class="art-pill">CARTEIRA ATIVA</span><strong>${shortMoney(t.balance)} MT</strong><span class="art-trend">${icon('trend',16)} Gestão inteligente</span></div></div></div>
  <div class="stats-grid">${statCard('Carteira em aberto', money(t.balance), 'Total de saldos pendentes', 'wallet', 'teal')}${statCard('Clientes ativos', String(t.activeClients), 'Registos em situação ativa','clients','blue')}${statCard('Créditos ativos', String(t.activeLoans), 'Operações não liquidadas','loans','purple')}${statCard('Em atraso', String(t.overdue).padStart(2,'0'), 'Requerem acompanhamento', 'overdue','orange')}</div>
  <div class="analytics-grid"><section class="panel analytics-panel"><div class="panel-heading"><div><span class="panel-eyebrow">DESEMPENHO</span><h3>Movimento financeiro</h3><p>Evolução mensal dos registos simulados</p></div><span class="panel-period">Últimos 7 meses ▾</span></div><div class="chart-legend"><span><i class="legend-payments"></i> Pagamentos recebidos</span><span><i class="legend-credit"></i> Crédito concedido</span></div>${chartMarkup()}</section>
  <section class="panel portfolio-panel"><div class="panel-heading"><div><span class="panel-eyebrow">DISTRIBUIÇÃO</span><h3>Estado da carteira</h3><p>Empréstimos por situação</p></div><span class="more-dots">•••</span></div>${creditPortfolio()}<button class="text-link" data-route="emprestimos">Ver carteira completa ${icon('arrow',16)}</button></section></div>
  <div class="bottom-grid"><section class="panel"><div class="panel-heading small"><div><span class="panel-eyebrow">OPERAÇÕES</span><h3>Empréstimos recentes</h3></div><button class="text-link" data-route="emprestimos">Ver todos ${icon('arrow',15)}</button></div><div class="table-wrap"><table><thead><tr><th>Cliente</th><th>Referência</th><th>Valor</th><th>Estado</th></tr></thead><tbody>${recents.map(l => `<tr><td><div class="person-cell">${avatar(lookup(l.clientId))}<span>${escapeHTML(lookup(l.clientId))}</span></div></td><td class="mono">${escapeHTML(l.id)}</td><td class="bold-cell">${money(l.principal)}</td><td>${status(l.status)}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="panel activity-panel"><div class="panel-heading small"><div><span class="panel-eyebrow">EM TEMPO REAL</span><h3>Atividade recente</h3></div><span class="activity-live"><i></i> Demo</span></div><div class="activity-list">${db.events.slice(0,5).map(e => `<div class="activity-item"><span class="activity-icon ${escapeHTML(e.kind)}">${icon(e.kind === 'payment' ? 'wallet' : e.kind === 'approved' ? 'check' : e.kind === 'warning' ? 'alert' : 'clients',17)}</span><span><strong>${escapeHTML(e.message)}</strong><small>${dateLabel(e.time)}</small></span></div>`).join('')}</div></section></div>`;
}
function table(headers: string[], rows: string[][], empty = 'Nenhum registo encontrado.'): string {
  const size = 9; const pages = Math.max(1, Math.ceil(rows.length / size)); page = Math.min(page, pages);
  const shown = rows.slice((page-1)*size, page*size);
  return `<div class="panel data-panel"><div class="table-summary"><span><b>${rows.length}</b> resultados encontrados</span><span>Dados demonstrativos · JCF</span></div><div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th>${escapeHTML(h)}</th>`).join('')}</tr></thead><tbody>${shown.length?shown.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${headers.length}" class="empty-cell">${icon('search',28)}<p>${empty}</p></td></tr>`}</tbody></table></div><div class="table-footer"><span>A mostrar ${rows.length ? (page-1)*size+1 : 0}–${Math.min(rows.length,page*size)} de ${rows.length}</span><div class="pager"><button data-page="${page-1}" ${page===1?'disabled':''} aria-label="Página anterior">${icon('chevron',16,'flip')}</button><b>${page} / ${pages}</b><button data-page="${page+1}" ${page===pages?'disabled':''} aria-label="Página seguinte">${icon('chevron',16)}</button></div></div></div>`;
}
function sectionSummary(title: string, explanation: string, metric?: string): string { return `<div class="section-overview"><div><h2>${title}</h2><p>${explanation}</p></div>${metric ? `<span class="overview-count">${metric}</span>` : ''}</div>`; }
function clientsView(): string { const found = filterRows(db.clients, c => `${c.name} ${c.id} ${c.phone} ${c.district}`); return sectionSummary('Diretório de clientes','Informações de contacto e estado de cada cliente.',`${db.clients.length} clientes`) + table(['Cliente','Referência','Contacto','Distrito','Situação','Ações'], found.map(c=> [`<div class="person-cell">${avatar(c.name)}<span><strong>${escapeHTML(c.name)}</strong><small>${escapeHTML(c.email)}</small></span></div>`,`<span class="mono">${escapeHTML(c.id)}</span>`,escapeHTML(c.phone),escapeHTML(c.district),status(c.status),`<button class="table-action" data-action="view-client" data-id="${escapeHTML(c.id)}" aria-label="Ver cliente">${icon('eye',17)}</button>`])); }
function applicationsView(): string { const found=filterRows(db.applications,a=>`${a.id} ${lookup(a.clientId)} ${a.purpose} ${a.status}`); return sectionSummary('Pedidos de financiamento','Pedidos sujeitos à avaliação demonstrativa. Nenhuma decisão é bancária.',`${db.applications.filter(a=>a.status==='Em análise').length} pendentes`) + table(['Pedido','Cliente','Montante','Prazo','Finalidade','Situação','Ações'],found.map(a=>[`<span class="mono">${escapeHTML(a.id)}</span>`,`<div class="person-cell">${avatar(lookup(a.clientId))}<span>${escapeHTML(lookup(a.clientId))}</span></div>`,`<strong>${money(a.value)}</strong>`,`${a.months} meses`,escapeHTML(a.purpose),status(a.status),a.status==='Em análise'?`<div class="action-group"><button class="small-action approve" data-action="decide" data-id="${escapeHTML(a.id)}" data-decision="Aprovada" title="Aprovar na demonstração">${icon('check',16)}</button><button class="small-action decline" data-action="decide" data-id="${escapeHTML(a.id)}" data-decision="Rejeitada" title="Rejeitar na demonstração">${icon('close',16)}</button></div>`:`<span class="muted">Decidido</span>`])); }
function loansView(): string { const found=filterRows(db.loans,l=>`${l.id} ${lookup(l.clientId)} ${l.status}`); const t=totals(db); return `<div class="micro-stats">${miniCard('Montante concedido',money(t.lent),'layers')}${miniCard('Saldo em aberto',money(t.balance),'wallet')}${miniCard('Em atraso',String(t.overdue),'alert')}</div>` + sectionSummary('Todas as operações','Acompanhe capital, saldo e vencimento.',`${db.loans.length} empréstimos`) + table(['Referência','Cliente','Capital','Saldo','Vencimento','Estado','Ações'],found.map(l=>[`<span class="mono">${escapeHTML(l.id)}</span>`,escapeHTML(lookup(l.clientId)),`<strong>${money(l.principal)}</strong>`,money(l.balance),dateLabel(l.dueDate),status(l.status),l.balance>0?`<button class="table-action" data-action="new-payment" data-id="${escapeHTML(l.id)}" title="Registar pagamento demo">${icon('plus',16)}</button>`:`<span class="muted">—</span>`])); }
function miniCard(label: string, value: string, ic: string) {return `<article class="mini-stat"><span class="mini-icon">${icon(ic,18)}</span><div><small>${label}</small><strong>${value}</strong></div></article>`;}
function paymentsView(): string { const filtered=filterRows(db.payments,p=>`${p.id} ${p.loanId} ${p.method} ${lookup(db.loans.find(l=>l.id===p.loanId)?.clientId??'')}`); return `<div class="micro-stats">${miniCard('Recebimentos registados',money(totals(db).received),'wallet')}${miniCard('Movimentos',`${db.payments.length}`,'activity')}${miniCard('Métodos disponíveis','4 métodos','layers')}</div>` + sectionSummary('Histórico de pagamentos','Lançamentos fictícios. Não existe integração M-Pesa/e-Mola.') + table(['Referência','Empréstimo','Cliente','Montante','Método','Data'],filtered.map(p=>[`<span class="mono">${escapeHTML(p.id)}</span>`,escapeHTML(p.loanId),escapeHTML(lookup(db.loans.find(l=>l.id===p.loanId)?.clientId??'')),`<strong class="amount-green">${money(p.amount)}</strong>`,escapeHTML(p.method),dateLabel(p.date)])); }
function collectionsView(): string { const list=filterRows(db.loans.filter(l=>l.status==='Em atraso'),l=>`${l.id} ${lookup(l.clientId)}`); return `<div class="attention-banner">${icon('alert',24)}<div><strong>Lista de acompanhamento preventivo</strong><span>As situações de atraso apresentadas são simuladas. Não enviar notificações reais com base nestes dados.</span></div></div>` + sectionSummary('Créditos em acompanhamento','Operações sinalizadas para cobrança.',`${list.length} ocorrências`) + table(['Empréstimo','Cliente','Telefone','Saldo pendente','Vencimento','Situação'],list.map(l=>[`<span class="mono">${escapeHTML(l.id)}</span>`,escapeHTML(lookup(l.clientId)),escapeHTML(findClient(db,l.clientId)?.phone),`<strong>${money(l.balance)}</strong>`,dateLabel(l.dueDate),status('Em atraso')])); }
function guaranteesView(): string { const arr=db.loans.filter((_,i)=>i%2===0).map((l,i)=>({ id:`GAR-${String(i+1).padStart(4,'0')}`,loan:l,type:['Equipamento','Viatura','Imóvel','Stock comercial'][i%4],estimated:Math.round(l.principal*1.3),condition:i%6===0?'Pendente':'Registada'})); const rows=filterRows(arr,g=>`${g.id} ${g.loan.id} ${lookup(g.loan.clientId)} ${g.type}`); return `<div class="attention-banner neutral-banner">${icon('shield',24)}<div><strong>Registos ilustrativos</strong><span>As garantias são derivadas dos empréstimos de demonstração e não representam avaliações ou documentos válidos.</span></div></div>` + sectionSummary('Mapa de garantias','Referências exemplificativas de ativos e respetivos valores.') + table(['Garantia','Cliente','Tipo','Empréstimo','Valor ilustrativo','Estado'],rows.map(g=>[`<span class="mono">${g.id}</span>`,escapeHTML(lookup(g.loan.clientId)),g.type,escapeHTML(g.loan.id),money(g.estimated),status(g.condition)])); }
function contractsView(): string { const list=filterRows(db.loans,l=>`${l.id} ${lookup(l.clientId)}`); return `<div class="attention-banner neutral-banner">${icon('document',24)}<div><strong>Contratos não emitidos</strong><span>Estados meramente demonstrativos; nenhum documento com validade jurídica é gerado.</span></div></div>` + sectionSummary('Registo contratual','Visualização dos contratos associados às operações.') + table(['Contrato','Cliente','Empréstimo','Montante','Data','Estado'],list.map((l,i)=>[`<span class="mono">CON-${String(i+1).padStart(4,'0')}</span>`,escapeHTML(lookup(l.clientId)),escapeHTML(l.id),money(l.principal),dateLabel(l.startDate),status('Pendente de assinatura')])); }
function reportsView(): string { const t=totals(db); const avg = db.loans.length?t.lent/db.loans.length:0; const delayed=db.loans.filter(l=>l.status==='Em atraso').reduce((s,l)=>s+l.balance,0); return `<div class="reports-grid">${reportTile('Crédito concedido',money(t.lent),'Total dos empréstimos','loans')}${reportTile('Montante recebido',money(t.received),'Registos de pagamentos','wallet')}${reportTile('Crédito médio',money(avg),'Valor médio por operação','chart')}${reportTile('Valor em atraso',money(delayed),'Saldo sinalizado','overdue')}</div><section class="panel report-wide"><div><span class="panel-eyebrow">EXPORTAÇÃO</span><h3>Relatório consolidado</h3><p>Exporta a lista atual de empréstimos para CSV e abre-a no Excel. Apenas contém dados de demonstração.</p><button class="btn btn-primary" data-action="export-report">${icon('download',17)} Descarregar CSV</button></div><span class="report-graphic">${icon('chart',86)}</span></section><section class="panel report-explanation"><h3>Como interpretar os dados</h3><p>Os indicadores apresentados são calculados sobre uma base fictícia guardada no navegador. A taxa de 5% usada nos exemplos não representa uma proposta de crédito ou condições comerciais da JCF.</p></section>`; }
function reportTile(title:string,value:string,sub:string,ic:string){return `<article class="report-tile"><span class="report-icon">${icon(ic,21)}</span><span>${title}</span><strong>${value}</strong><small>${sub}</small></article>`;}
function usersView(): string { const users=[['Administrador Demo','Administrador','Acesso ilustrativo'],['Gestor de Crédito','Gestor','Acesso ilustrativo'],['Analista de Risco','Analista','Acesso ilustrativo'],['Operador de Caixa','Operador','Acesso ilustrativo'],['Supervisor de Cobrança','Supervisor','Acesso ilustrativo']];return `<div class="attention-banner">${icon('alert',24)}<div><strong>Controlo de acesso ainda não implementado</strong><span>Estas contas não existem num servidor. Não usar esta demonstração com informações pessoais verdadeiras.</span></div></div>`+sectionSummary('Perfis previstos','Papéis sugeridos para implementação futura.')+table(['Utilizador','Perfil','Estado'],filterRows(users,u=>u.join(' ')).map(([name,role,state])=>[`<div class="person-cell">${avatar(name)}<strong>${name}</strong></div>`,role,status(state)])); }
function settingsView(): string {return `<div class="settings-grid"><section class="panel settings-panel"><span class="panel-eyebrow">IDENTIDADE</span><h3>Organização</h3><div class="settings-brand"><div class="settings-logo">J</div><div><strong>JCF Microcrédito</strong><small>Gestão de microfinanças · Moçambique</small></div></div><div class="settings-row"><span>Moeda padrão</span><strong>Metical (MZN)</strong></div><div class="settings-row"><span>Idioma</span><strong>Português (Moçambique)</strong></div><div class="settings-row"><span>Versão</span><strong>1.0 · Demonstração</strong></div></section><section class="panel settings-panel"><span class="panel-eyebrow">DADOS</span><h3>Ambiente demonstrativo</h3><p>Os dados desta versão são armazenados apenas no navegador com <code>localStorage</code>. Não existe conta, sincronização, backup remoto ou integração com banco.</p><div class="data-state">${icon('shield',21)}<span><strong>Dados locais</strong><small>${db.clients.length} clientes · ${db.loans.length} empréstimos simulados</small></span></div><button class="btn btn-outline danger-outline" data-action="confirm-reset">${icon('reset',17)} Restaurar dados de demonstração</button></section><section class="panel settings-panel full-width"><span class="panel-eyebrow">SEGURANÇA</span><h3>Antes de utilizar em produção</h3><div class="security-checklist">${['Backend seguro e base de dados PostgreSQL','Login com autenticação multifator e perfis por função','Cálculo financeiro e calendário de prestações auditáveis','Armazenamento seguro de documentos e consentimentos','Auditoria no servidor, cópias de segurança e controlo regulatório'].map(x=>`<span>${icon('alert',16)} ${x}</span>`).join('')}</div></section></div>`; }
function renderView(): string {
  switch (route) {
    case 'clientes':return clientsView(); case 'solicitacoes':return applicationsView();case 'emprestimos':return loansView();case 'pagamentos':return paymentsView();case 'cobrancas':return collectionsView();case 'garantias':return guaranteesView();case 'contratos':return contractsView();case 'relatorios':return reportsView();case 'utilizadores':return usersView();case 'definicoes':return settingsView();default:return dashboard();
  }
}
function render():void {if (!root)return;root.innerHTML=layout();}
function refreshView():void{const target=document.getElementById('view');if(target)target.innerHTML=renderView();}
function toast(message:string,kind:'success'|'error'='success'):void {const place=document.getElementById('toast-root');if(!place)return;place.innerHTML=`<div class="toast ${kind}">${icon(kind==='success'?'check':'alert',19)}<span>${escapeHTML(message)}</span><button data-action="dismiss-toast" aria-label="Fechar">${icon('close',15)}</button></div>`;window.setTimeout(()=>{if(place)place.innerHTML='';},4500);}
function selectOptions(list: {value:string; label:string}[], selected?:string):string {return list.map(l=>`<option value="${escapeHTML(l.value)}" ${l.value===selected?'selected':''}>${escapeHTML(l.label)}</option>`).join('');}
function modal(type:string, id?:string):void{
  const target=document.getElementById('modal-root');if(!target)return;
  let title='',subtitle='',fields='',button='Guardar';
  if(type==='new-client') {title='Novo cliente';subtitle='Adiciona um registo fictício à carteira.';button='Registar cliente';fields=`<div class="field"><label>Nome completo *</label><input name="name" required minlength="3" placeholder="Ex.: Maria Matola" autofocus /></div><div class="field-grid"><div class="field"><label>Contacto *</label><input name="phone" required placeholder="+258 84 000 0000" /></div><div class="field"><label>Distrito *</label><select name="district" required><option value="">Selecionar...</option>${selectOptions(['KaMpfumo','KaMaxakeni','KaMavota','KaMubukwana','Matola','Boane','Marracuene'].map(x=>({value:x,label:x})))}</select></div></div><div class="field-grid"><div class="field"><label>N.º documento (opcional)</label><input name="document" placeholder="Identificação fictícia" /></div><div class="field"><label>Email (opcional)</label><input name="email" type="email" placeholder="cliente@exemplo.test" /></div></div>`;}
  else if(type==='new-application'){title='Nova solicitação';subtitle='Pedido demonstrativo de microcrédito.';button='Criar solicitação';fields=`<div class="field"><label>Cliente *</label><select name="clientId" required><option value="">Selecionar cliente...</option>${selectOptions(db.clients.map(c=>({value:c.id,label:`${c.name} · ${c.id}`})))}</select></div><div class="field-grid"><div class="field"><label>Montante (MT) *</label><input name="value" type="number" min="1000" max="2000000" required placeholder="50000" /></div><div class="field"><label>Prazo (meses) *</label><select name="months" required>${selectOptions([3,6,9,12,18,24,36].map(x=>({value:String(x),label:`${x} meses`})),'12')}</select></div></div><div class="field"><label>Finalidade *</label><select name="purpose" required>${selectOptions(['Capital de giro','Expansão do negócio','Equipamento comercial','Agricultura','Comércio a retalho','Serviços'].map(x=>({value:x,label:x})))}</select></div><div class="form-notice">Taxa de referência: 5% — valor fictício, sem cálculo de juros.</div>`;}
  else if(type==='new-payment'){title='Registar pagamento';subtitle='Amortização local de teste — sem movimentar dinheiro.';button='Registar pagamento';const eligible=db.loans.filter(l=>l.balance>0);const selected=eligible.find(l=>l.id===id)??eligible[0];fields=`<div class="field"><label>Empréstimo *</label><select name="loanId" required>${selectOptions(eligible.map(l=>({value:l.id,label:`${l.id} · ${lookup(l.clientId)} · saldo ${money(l.balance)}`})),selected?.id)}</select></div><div class="field-grid"><div class="field"><label>Montante (MT) *</label><input name="amount" type="number" min="0.01" step="0.01" required placeholder="2500" /></div><div class="field"><label>Método *</label><select name="method">${selectOptions(['M-Pesa','e-Mola','Transferência','Numerário'].map(x=>({value:x,label:x})))}</select></div></div><div class="form-notice">Este registo apenas altera dados fictícios neste dispositivo.</div>`;}
  else if(type==='view-client'){const c=db.clients.find(x=>x.id===id);if(!c)return;title='Ficha do cliente';subtitle=`Referência ${c.id}`;button='Fechar';fields=`<div class="client-profile">${avatar(c.name)}<div><strong>${escapeHTML(c.name)}</strong><span>${status(c.status)}</span></div></div><div class="detail-row"><span>Telefone</span><strong>${escapeHTML(c.phone)}</strong></div><div class="detail-row"><span>Distrito</span><strong>${escapeHTML(c.district)}</strong></div><div class="detail-row"><span>Email</span><strong>${escapeHTML(c.email || 'Não indicado')}</strong></div><div class="detail-row"><span>Registo</span><strong>${dateLabel(c.createdAt)}</strong></div><div class="detail-row"><span>Empréstimos</span><strong>${db.loans.filter(l=>l.clientId===c.id).length}</strong></div>`;}
  else if(type==='decide'){const a=db.applications.find(x=>x.id===id);if(!a)return;const decision=window.__jcfDecision || 'Aprovada';title=decision==='Aprovada'?'Aprovar solicitação':'Rejeitar solicitação';subtitle='Confirmação simulada';button=decision==='Aprovada'?'Aprovar (demo)':'Rejeitar (demo)';fields=`<div class="confirmation"><span class="confirm-mark">${icon('alert',24)}</span><p>Confirmas que desejas <strong>${decision==='Aprovada'?'aprovar':'rejeitar'}</strong> o pedido <strong>${escapeHTML(a.id)}</strong> de ${escapeHTML(lookup(a.clientId))}?</p><p>A ação só altera a demonstração local.</p><input type="hidden" name="id" value="${escapeHTML(id)}"/><input type="hidden" name="decision" value="${decision}"/></div>`;}
  else if(type==='confirm-reset'){title='Restaurar demonstração';subtitle='Esta ação elimina alterações feitas neste navegador.';button='Sim, restaurar';fields=`<div class="confirmation"><span class="confirm-mark">${icon('alert',24)}</span><p>Desejas recuperar os dados fictícios originais?</p><p>Clientes, solicitações e pagamentos adicionados manualmente serão substituídos.</p></div>`;}
  else if(type==='show-activities'){title='Atividades recentes';subtitle='Eventos internos desta demonstração';button='Fechar';fields=`<div class="activity-list modal-activities">${db.events.slice(0,12).map(e=>`<div class="activity-item"><span class="activity-icon ${escapeHTML(e.kind)}">${icon('activity',17)}</span><span><strong>${escapeHTML(e.message)}</strong><small>${dateLabel(e.time)}</small></span></div>`).join('')}</div>`;}
  else return;
  target.innerHTML=`<div class="modal-backdrop" data-action="close-modal"><div class="dialog" role="dialog" aria-modal="true" aria-label="${escapeHTML(title)}" data-stop="true"><div class="dialog-header"><div><span class="panel-eyebrow">JCF MICROCRÉDITO</span><h2>${title}</h2><p>${subtitle}</p></div><button type="button" class="icon-button" data-action="close-modal" aria-label="Fechar">${icon('close',20)}</button></div><form data-form="${type}"><div class="dialog-body">${fields}</div><div class="dialog-footer"><button type="button" class="btn btn-outline" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">${button}</button></div></form></div></div>`;
  document.body.classList.add('has-modal');
  target.querySelector<HTMLElement>('input[autofocus]')?.focus();
}
declare global { interface Window { __jcfDecision?: 'Aprovada'|'Rejeitada' } }
function closeModal():void{const x=document.getElementById('modal-root');if(x)x.innerHTML='';document.body.classList.remove('has-modal');}
function downloadCSV():void {const headers=['Empréstimo','Cliente','Capital (MZN)','Saldo (MZN)','Situação','Vencimento'];const data=db.loans.map(l=>[l.id,lookup(l.clientId),String(l.principal),String(l.balance),l.status,l.dueDate.slice(0,10)]);const csv='\uFEFF'+[headers,...data].map(row=>row.map(s=>`"${s.replace(/"/g,'""')}"`).join(';')).join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='jcf-relatorio-demo.csv';a.click();window.setTimeout(()=>URL.revokeObjectURL(url),2000);toast('Relatório CSV descarregado.');}
function onNavigate():void{const raw=location.hash.replace(/^#\/?/,'').split('/')[0] || 'dashboard';route=pageText[raw]?raw:'dashboard';query='';page=1;mobileOpen=false;render();window.scrollTo({top:0,behavior:'instant'});}
window.addEventListener('hashchange',onNavigate);
document.addEventListener('click',e=>{
  const el=(e.target as HTMLElement).closest<HTMLElement>('[data-action], [data-route], [data-page]');if(!el)return;
  if(el.dataset.stop)return;
  if(el.dataset.route){location.hash=`/${el.dataset.route}`;return;}
  if(el.dataset.page){page=Number(el.dataset.page);refreshView();return;}
  const action=el.dataset.action;
  if(action==='close-modal'){if((e.target as HTMLElement).closest('[data-stop]') && el.classList.contains('modal-backdrop')) return;closeModal();return;}
  if(action==='toggle-menu'){mobileOpen=true;render();return;}
  if(action==='close-menu'){mobileOpen=false;render();return;}
  if(action==='dismiss-toast'){const x=document.getElementById('toast-root');if(x)x.innerHTML='';return;}
  if(action==='export-report'){downloadCSV();return;}
  if(action==='decide'){window.__jcfDecision=el.dataset.decision as 'Aprovada'|'Rejeitada';modal('decide',el.dataset.id);return;}
  if(action)modal(action,el.dataset.id);
});
document.addEventListener('input',e=>{const t=e.target as HTMLInputElement;if(t.id==='global-search'){query=t.value;page=1;refreshView();}});
document.addEventListener('submit',e=>{
  const form=e.target as HTMLFormElement;const kind=form.dataset.form;if(!kind)return;e.preventDefault();
  const fd=new FormData(form);const value=(key:string)=>String(fd.get(key)??'');
  try{
    let message = 'Operação de demonstração concluída.';
    if(kind==='new-client'){createClient(db,{name:value('name'),phone:value('phone'),district:value('district'),document:value('document'),email:value('email')});message='Cliente de demonstração criado.';}
    else if(kind==='new-application'){createApplication(db,{clientId:value('clientId'),value:Number(value('value')),months:Number(value('months')),purpose:value('purpose')});message='Solicitação criada para análise.';}
    else if(kind==='new-payment'){registerPayment(db,{loanId:value('loanId'),amount:Number(value('amount')),method:value('method')});message='Pagamento demonstrativo registado.';}
    else if(kind==='decide'){decideApplication(db,value('id'),value('decision') as 'Aprovada'|'Rejeitada');message='Decisão de demonstração guardada.';}
    else if(kind==='confirm-reset'){db=resetData();message='Dados originais restaurados.';}
    closeModal();render();toast(message);
  }catch(error){toast(error instanceof Error?error.message:'Ocorreu um erro.','error');}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeModal();
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.getElementById('global-search')?.focus();}
});
onNavigate();
