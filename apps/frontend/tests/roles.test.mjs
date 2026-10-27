import test from 'node:test';
import assert from 'node:assert/strict';
import { ROLES, ROLE_ORDER, canAct, canVisit, isRoleId, navFor, DEMO_CLIENT_ID, clientLoans, clientPayments, clientApplications } from '../dist/roles.js';
import { makeDemoData } from '../dist/data.js';
test('os seis papéis possuem painéis distintos',()=>{
  assert.equal(ROLE_ORDER.length,6);
  assert.equal(new Set(ROLE_ORDER).size,6);
  for(const id of ROLE_ORDER){
    assert.ok(ROLES[id].name);
    assert.ok(canVisit(id,'dashboard'));
    assert.ok(navFor(id).length>=4);
    assert.deepEqual(navFor(id).map(i=>i.id).sort(),[...ROLES[id].pages].sort());
  }
  assert.ok(isRoleId('cliente'));
  assert.equal(isRoleId('superadmin-falso'),false);
});
test('ações são diferentes e URLs não autorizadas são bloqueadas no modo demo',()=>{
  assert.ok(canAct('gestor','decide'));
  assert.ok(canAct('admin','decide'));
  assert.equal(canAct('analista','decide'),false);
  assert.equal(canAct('cobranca','new-payment'),false);
  assert.ok(canAct('tesouraria','new-payment'));
  assert.ok(canAct('cobranca','note-collection'));
  assert.equal(canVisit('cliente','clientes'),false);
  assert.equal(canVisit('cliente','utilizadores'),false);
  assert.equal(canVisit('cliente','pagamentos'),false);
  assert.equal(canAct('cliente','export-report'),false);
  assert.equal(canAct('cliente','new-client'),false);
  assert.equal(canAct('cliente','decide'),false);
  assert.ok(canAct('cliente','client-application'));
});
test('listas do portal do cliente estão limitadas à identidade de demonstração',()=>{
  const db=makeDemoData();
  const ownLoans=clientLoans(db,DEMO_CLIENT_ID);
  const ownApps=clientApplications(db,DEMO_CLIENT_ID);
  const ownPayments=clientPayments(db,DEMO_CLIENT_ID);
  assert.ok(ownLoans.every(l=>l.clientId===DEMO_CLIENT_ID));
  assert.ok(ownApps.every(a=>a.clientId===DEMO_CLIENT_ID));
  const ids=new Set(ownLoans.map(l=>l.id));
  assert.ok(ownPayments.every(p=>ids.has(p.loanId)));
  assert.ok(ownLoans.length<db.loans.length);
});
