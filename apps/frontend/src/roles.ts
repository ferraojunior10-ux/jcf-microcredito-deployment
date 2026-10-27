/** Perfis de interface para demonstração, NÃO constituem autenticação/autorização de servidor. */
import type { Database, Application, Loan, Payment } from './data.js';

export type RoleId = 'admin' | 'gestor' | 'analista' | 'tesouraria' | 'cobranca' | 'cliente';
export type DemoAction = 'new-client' | 'new-application' | 'client-application' | 'decide' | 'new-payment' | 'note-collection' | 'export-report' | 'confirm-reset' | 'view-client' | 'show-activities';
export type NavItem = { id: string; title: string; icon: string; group: string };
export const ROLE_ORDER: RoleId[] = ['admin','gestor','analista','tesouraria','cobranca','cliente'];
export const DEMO_CLIENT_ID = 'CLI-0001';

export const NAV: NavItem[] = [
  {id:'dashboard',title:'Visão geral',icon:'dashboard',group:'PRINCIPAL'},
  {id:'clientes',title:'Clientes',icon:'clients',group:'PRINCIPAL'},
  {id:'solicitacoes',title:'Solicitações',icon:'clipboard',group:'PRINCIPAL'},
  {id:'emprestimos',title:'Empréstimos',icon:'loans',group:'PRINCIPAL'},
  {id:'pagamentos',title:'Pagamentos',icon:'wallet',group:'FINANCEIRO'},
  {id:'cobrancas',title:'Cobranças',icon:'overdue',group:'FINANCEIRO'},
  {id:'garantias',title:'Garantias',icon:'shield',group:'FINANCEIRO'},
  {id:'contratos',title:'Contratos',icon:'document',group:'FINANCEIRO'},
  {id:'relatorios',title:'Relatórios',icon:'chart',group:'GESTÃO'},
  {id:'utilizadores',title:'Equipa & acessos',icon:'users',group:'GESTÃO'},
  {id:'definicoes',title:'Definições',icon:'gear',group:'GESTÃO'},
  {id:'meus-pedidos',title:'Meus pedidos',icon:'clipboard',group:'O MEU CRÉDITO'},
  {id:'meus-emprestimos',title:'Meus empréstimos',icon:'loans',group:'O MEU CRÉDITO'},
  {id:'meus-pagamentos',title:'Meus pagamentos',icon:'wallet',group:'O MEU CRÉDITO'},
  {id:'meu-perfil',title:'Meu perfil',icon:'clients',group:'A MINHA CONTA'},
];

export const ROLES: Record<RoleId, { name: string; short: string; person: string; initials: string; description: string; summary: string; icon: string; color: string; pages: string[]; actions: DemoAction[] }> = {
  admin: {name:'Administrador',short:'Administração',person:'Administrador JCF',initials:'AD',description:'Supervisão global, utilizadores, operações e indicadores.',summary:'Controlo de toda a operação',icon:'shield',color:'teal',pages:['dashboard','clientes','solicitacoes','emprestimos','pagamentos','cobrancas','garantias','contratos','relatorios','utilizadores','definicoes'],actions:['new-client','new-application','decide','new-payment','note-collection','export-report','confirm-reset','view-client','show-activities']},
  gestor: {name:'Gestor de Crédito',short:'Gestão de crédito',person:'Gestor de Crédito',initials:'GC',description:'Decisões de crédito, carteira, garantias e contratos.',summary:'Aprovações e qualidade da carteira',icon:'loans',color:'blue',pages:['dashboard','clientes','solicitacoes','emprestimos','garantias','contratos','relatorios'],actions:['new-client','new-application','decide','export-report','view-client','show-activities']},
  analista: {name:'Analista de Crédito',short:'Análise de risco',person:'Analista de Risco',initials:'AC',description:'Triagem documental, análise de pedidos e garantias.',summary:'Análise e preparação de pareceres',icon:'clipboard',color:'purple',pages:['dashboard','clientes','solicitacoes','garantias','contratos'],actions:['new-application','view-client','show-activities']},
  tesouraria: {name:'Tesouraria / Caixa',short:'Tesouraria',person:'Operador de Caixa',initials:'CX',description:'Recebimentos, amortizações e conferência de movimentos.',summary:'Operações de caixa demonstrativas',icon:'wallet',color:'teal',pages:['dashboard','pagamentos','emprestimos','relatorios'],actions:['new-payment','export-report','show-activities']},
  cobranca: {name:'Agente de Cobrança',short:'Cobranças',person:'Agente de Cobrança',initials:'CB',description:'Créditos vencidos, acompanhamento e notas de contacto.',summary:'Recuperação e acompanhamento',icon:'overdue',color:'orange',pages:['dashboard','cobrancas','emprestimos','clientes'],actions:['view-client','note-collection','show-activities']},
  cliente: {name:'Cliente',short:'Portal do cliente',person:'Ana Macuácua',initials:'AM',description:'Área pessoal com pedidos, empréstimos e pagamentos próprios.',summary:'O meu crédito, num único lugar',icon:'clients',color:'blue',pages:['dashboard','meus-pedidos','meus-emprestimos','meus-pagamentos','meu-perfil'],actions:['client-application']},
};
export function isRoleId(value: unknown): value is RoleId {return typeof value === 'string' && Object.prototype.hasOwnProperty.call(ROLES,value);}
export function canVisit(role: RoleId, route: string): boolean {return ROLES[role].pages.includes(route);}
export function canAct(role: RoleId, action: string): boolean {return ROLES[role].actions.includes(action as DemoAction);}
export function navFor(role: RoleId): NavItem[] {return NAV.filter(p => canVisit(role,p.id));}
export function clientApplications(db: Database, clientId: string): Application[] {return db.applications.filter(a=>a.clientId===clientId);}
export function clientLoans(db: Database, clientId: string): Loan[] {return db.loans.filter(l=>l.clientId===clientId);}
export function clientPayments(db: Database, clientId: string): Payment[] {
  const ids = new Set(clientLoans(db,clientId).map(l=>l.id));
  return db.payments.filter(p=>ids.has(p.loanId));
}
