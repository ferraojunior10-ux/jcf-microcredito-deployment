import test from 'node:test';
import assert from 'node:assert/strict';
import { makeDemoData, createClient, createApplication, decideApplication, registerPayment, totals, findClient } from '../dist/data.js';
test('estrutura de demonstração íntegra', () => {
  const db = makeDemoData();
  assert.equal(db.clients.length, 24);
  assert.equal(db.applications.length, 38);
  assert.equal(db.loans.length, 30);
  assert.ok(db.loans.every(l => findClient(db, l.clientId)));
  assert.ok(db.payments.every(p => db.loans.some(l => l.id === p.loanId)));
  assert.ok(totals(db).balance > 0);
});
test('cliente válido e validação do formulário', () => {
  const db = makeDemoData();
  const c = createClient(db, { name: 'Cliente Teste', phone: '+258 840000000', district: 'Matola' });
  assert.equal(db.clients[0].id, c.id);
  assert.throws(() => createClient(db, { name: 'A', phone: 'x', district: '' }));
});
test('solicitação aprovada cria empréstimo', () => {
  const db = makeDemoData();
  const a = createApplication(db, { clientId: db.clients[0].id, value: 50000, months: 12, purpose: 'Comércio' });
  decideApplication(db, a.id, 'Aprovada');
  assert.ok(db.loans.some(l => l.applicationId === a.id));
  assert.throws(() => decideApplication(db, a.id, 'Aprovada'));
});
test('pagamento reduz saldo, impede valores indevidos e liquida', () => {
  const db = makeDemoData();
  const loan = db.loans.find(l => l.balance > 0);
  assert.ok(loan);
  const initial = loan.balance;
  assert.throws(() => registerPayment(db, { loanId: loan.id, amount: initial + 1, method: 'M-Pesa' }));
  registerPayment(db, { loanId: loan.id, amount: initial, method: 'M-Pesa' });
  assert.equal(loan.balance, 0);
  assert.equal(loan.status, 'Liquidado');
});
