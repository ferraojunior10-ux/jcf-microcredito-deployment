// Dados e lógica APENAS DEMONSTRATIVOS. Nunca utilizar para empréstimos reais.
export type ClientStatus = 'Ativo' | 'Pendente';
export type ApplicationStatus = 'Em análise' | 'Aprovada' | 'Rejeitada';
export type LoanStatus = 'Ativo' | 'Em atraso' | 'Liquidado';
export type Client = { id: string; name: string; phone: string; district: string; document: string; email: string; status: ClientStatus; createdAt: string };
export type Application = { id: string; clientId: string; value: number; months: number; interestRate: number; purpose: string; status: ApplicationStatus; date: string };
export type Loan = { id: string; clientId: string; applicationId: string; principal: number; balance: number; interestRate: number; months: number; status: LoanStatus; startDate: string; dueDate: string };
export type Payment = { id: string; loanId: string; amount: number; method: string; date: string };
export type Event = { id: string; message: string; time: string; kind: string };
export type Database = { clients: Client[]; applications: Application[]; loans: Loan[]; payments: Payment[]; events: Event[] };
export const DB_KEY = 'jcf-microcredito-demo-v1';
const names = ['Ana Macuácua','Carlos Nhantumbo','Marta Chissano','João Mavota','Celina Matola','Paulo Mabunda','Rosa Tembe','Alberto Mondlane','Sónia Mucavele','Daniel Massingue','Lídia Cossa','Salvador Tembe','Ivone Machel','Eduardo Bila','Teresa Matusse','Augusto Cuamba','Fátima Sitoe','José Manjate','Ema Nhampossa','Abel Cumbane','Madalena Chilundo','Nélson Mondlane','Irene Fumo','Tomás Machava'];
const districts = ['KaMpfumo','KaMaxakeni','KaMavota','KaMubukwana','Matola','Boane','Marracuene'];
const purposes = ['Capital de giro','Expansão do negócio','Equipamento comercial','Agricultura','Comércio a retalho','Serviços'];
export const money = (n: number) => `${new Intl.NumberFormat('pt-MZ', { maximumFractionDigits: 0 }).format(n)} MT`;
export const shortMoney = (n: number) => n >= 1e6 ? `${(n / 1e6).toFixed(1).replace('.', ',')} M` : n >= 1000 ? `${Math.round(n / 1000)} mil` : `${Math.round(n)}`;
export const dateLabel = (iso: string) => new Intl.DateTimeFormat('pt-MZ', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(iso));
export const isoDaysAgo = (days: number) => new Date(Date.now() - days * 86400000).toISOString();
export const isoDaysFromNow = (days: number) => new Date(Date.now() + days * 86400000).toISOString();
const pad = (x: number, len = 4) => String(x).padStart(len, '0');
const copy = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

export function makeDemoData(): Database {
  const clients: Client[] = names.map((name, i) => ({
    id: `CLI-${pad(i + 1)}`, name, phone: `+258 84 ${String(2100000 + i * 1927).padStart(7, '0')}`,
    district: districts[i % districts.length], document: `1100${String(400000 + i * 1217)}`,
    email: `cliente${i + 1}@exemplo.test`, status: i % 9 === 0 ? 'Pendente' : 'Ativo', createdAt: isoDaysAgo(40 + i * 3),
  }));
  const applications: Application[] = Array.from({ length: 38 }, (_, i) => ({
    id: `SOL-${pad(2026, 4)}-${pad(i + 1, 3)}`, clientId: clients[(i * 7) % clients.length].id,
    value: 12000 + (i % 12) * 7500, months: [3, 6, 9, 12][i % 4], interestRate: 5,
    purpose: purposes[i % purposes.length], status: i < 30 ? 'Aprovada' : i < 35 ? 'Em análise' : 'Rejeitada', date: isoDaysAgo(i * 3 + 2),
  }));
  const loans: Loan[] = applications.slice(0, 30).map((a, i) => ({
    id: `EMP-${pad(2026, 4)}-${pad(i + 1, 3)}`, clientId: a.clientId, applicationId: a.id,
    principal: a.value, balance: i % 11 === 0 ? 0 : Math.round(a.value * (0.22 + (i % 6) * 0.105)),
    interestRate: a.interestRate, months: a.months,
    status: i % 11 === 0 ? 'Liquidado' : i % 8 === 0 ? 'Em atraso' : 'Ativo',
    startDate: isoDaysAgo(20 + i * 5), dueDate: isoDaysFromNow(i % 8 === 0 ? -8 - i : 18 + i * 5),
  }));
  const payments: Payment[] = Array.from({ length: 84 }, (_, i) => ({
    id: `PAG-${pad(i + 1)}`, loanId: loans[i % loans.length].id,
    amount: 900 + (i % 13) * 320, method: ['M-Pesa','e-Mola','Transferência'][i % 3], date: isoDaysAgo((i * 5) % 190),
  }));
  const events: Event[] = [
    { id: 'EV-1', message: 'Pagamento registado — M-Pesa', time: isoDaysAgo(0), kind: 'payment' },
    { id: 'EV-2', message: 'Solicitação aprovada — crédito comercial', time: isoDaysAgo(1), kind: 'approved' },
    { id: 'EV-3', message: 'Novo cliente registado na Matola', time: isoDaysAgo(2), kind: 'client' },
    { id: 'EV-4', message: 'Empréstimo sinalizado para cobrança', time: isoDaysAgo(3), kind: 'warning' },
  ];
  return { clients, applications, loans, payments, events };
}
export function loadData(): Database {
  try {
    if (typeof localStorage === 'undefined') return makeDemoData();
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) return makeDemoData();
    const db: unknown = JSON.parse(raw);
    if (typeof db === 'object' && db !== null && ['clients','applications','loans','payments','events'].every(k => Array.isArray((db as Record<string, unknown>)[k]))) return copy(db as Database);
  } catch { /* restaura dados de demonstração */ }
  return makeDemoData();
}
export function saveData(db: Database): void { try { if (typeof localStorage !== 'undefined') localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch { /* o modo privado pode bloquear armazenamento */ } }
export function resetData(): Database { const db = makeDemoData(); saveData(db); return db; }
export function findClient(db: Database, id: string): Client | undefined { return db.clients.find(c => c.id === id); }
const nextId = (prefix: string, length: number) => `${prefix}-${pad(length + 1)}`;
const event = (db: Database, message: string, kind: string): void => {
  db.events.unshift({ id: nextId('EV', db.events.length), message, kind, time: new Date().toISOString() });
};
export function createClient(db: Database, data: { name: string; phone: string; district: string; document?: string; email?: string }): Client {
  if (data.name.trim().length < 3) throw new Error('Indica um nome com pelo menos 3 caracteres.');
  if (!/^\+?[0-9 ()-]{9,20}$/.test(data.phone.trim())) throw new Error('Indica um número de telefone válido.');
  if (!data.district.trim()) throw new Error('Seleciona o distrito.');
  const client: Client = { id: nextId('CLI', db.clients.length), name: data.name.trim(), phone: data.phone.trim(), district: data.district.trim(), document: data.document?.trim() || '', email: data.email?.trim() || '', status: 'Ativo', createdAt: new Date().toISOString() };
  db.clients.unshift(client);
  event(db, `Novo cliente: ${client.name}`, 'client'); saveData(db); return client;
}
export function createApplication(db: Database, data: { clientId: string; value: number; months: number; purpose: string }): Application {
  if (!findClient(db, data.clientId)) throw new Error('Seleciona um cliente válido.');
  if (!Number.isFinite(data.value) || data.value < 1000 || data.value > 2000000) throw new Error('O valor deve estar entre 1.000 e 2.000.000 MT.');
  if (!Number.isInteger(data.months) || data.months < 1 || data.months > 36) throw new Error('O prazo deve ser de 1 a 36 meses.');
  if (!data.purpose.trim()) throw new Error('Indica a finalidade do crédito.');
  const app: Application = { id: nextId('SOL', db.applications.length), clientId: data.clientId, value: data.value, months: data.months, interestRate: 5, purpose: data.purpose.trim(), status: 'Em análise', date: new Date().toISOString() };
  db.applications.unshift(app); event(db, `Solicitação criada: ${app.id}`, 'client'); saveData(db); return app;
}
export function decideApplication(db: Database, id: string, decision: 'Aprovada' | 'Rejeitada'): void {
  const app = db.applications.find(a => a.id === id);
  if (!app || app.status !== 'Em análise') throw new Error('A solicitação já foi decidida ou não existe.');
  app.status = decision;
  if (decision === 'Aprovada') {
    db.loans.unshift({ id: nextId('EMP', db.loans.length), clientId: app.clientId, applicationId: app.id, principal: app.value, balance: app.value, interestRate: app.interestRate, months: app.months, status: 'Ativo', startDate: new Date().toISOString(), dueDate: isoDaysFromNow(app.months * 30) });
  }
  event(db, `Solicitação ${app.id} ${decision.toLowerCase()}`, decision === 'Aprovada' ? 'approved' : 'warning'); saveData(db);
}
export function registerPayment(db: Database, data: { loanId: string; amount: number; method: string }): Payment {
  const loan = db.loans.find(l => l.id === data.loanId);
  if (!loan || loan.balance <= 0) throw new Error('Seleciona um empréstimo com saldo pendente.');
  if (!Number.isFinite(data.amount) || data.amount <= 0 || data.amount > loan.balance) throw new Error('O valor deve ser positivo e não superar o saldo.');
  if (!['M-Pesa','e-Mola','Transferência','Numerário'].includes(data.method)) throw new Error('Método de pagamento inválido.');
  const payment: Payment = { id: nextId('PAG', db.payments.length), loanId: loan.id, amount: Math.round(data.amount * 100) / 100, method: data.method, date: new Date().toISOString() };
  loan.balance = Math.round((loan.balance - payment.amount) * 100) / 100;
  if (loan.balance === 0) loan.status = 'Liquidado';
  db.payments.unshift(payment); event(db, `Pagamento registado: ${money(payment.amount)} · ${loan.id}`, 'payment'); saveData(db); return payment;
}
export function totals(db: Database) {
  return {
    balance: db.loans.reduce((sum, l) => sum + l.balance, 0),
    lent: db.loans.reduce((sum, l) => sum + l.principal, 0),
    received: db.payments.reduce((sum, p) => sum + p.amount, 0),
    overdue: db.loans.filter(l => l.status === 'Em atraso').length,
    activeClients: db.clients.filter(c => c.status === 'Ativo').length,
    pending: db.applications.filter(a => a.status === 'Em análise').length,
    activeLoans: db.loans.filter(l => l.status !== 'Liquidado').length,
  };
}
