import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const base = new URL('../dist/', import.meta.url);
test('o build fornece entrada, estilos e JavaScript dos seis perfis', async () => {
  const html = await readFile(new URL('index.html',base),'utf8');
  const css = await readFile(new URL('public/styles.css',base),'utf8');
  const app = await readFile(new URL('app.js',base),'utf8');
  const roles = await readFile(new URL('roles.js',base),'utf8');
  assert.match(html,/JCF Microcrédito/);
  assert.match(html,/src="\/app.js"/);
  assert.match(css,/.roles-grid/);
  assert.match(app,/Bem-vindo à/);
  assert.match(roles,/Agente de Cobrança/);
  assert.ok(fileURLToPath(base).includes('dist'));
});
test('entrada oferece seis painéis e permite alternar com rotas específicas', async () => {
  let rendered = '';
  const listeners = {};
  let store = {};
  globalThis.sessionStorage = {
    getItem(key){return store[key] ?? null;},
    setItem(key,value){store[key]=value;},
    removeItem(key){delete store[key];},
  };
  globalThis.document = {
    getElementById: id => id==='app'?{set innerHTML(html){rendered=html;}}:null,
    addEventListener: (ev,fn)=>{listeners[ev]=fn;},
    body:{classList:{remove(){},add(){}}},
  };
  globalThis.window = {addEventListener:(ev,fn)=>{listeners[ev]=fn;},scrollTo:()=>{}};
  globalThis.location = {hash:'#/entrar'};
  await import('../dist/app.js?role-test=1');
  assert.match(rendered,/data-role="admin"/);
  assert.match(rendered,/data-role="cliente"/);
  assert.equal((rendered.match(/class="role-card role-card-/g)??[]).length,6);
  const roles = [
    ['admin','Carteira em aberto','href="#/utilizadores"'],
    ['gestor','Decisões com visão de carteira','href="#/garantias"'],
    ['analista','Cada pedido conta.','href="#/solicitacoes"'],
    ['tesouraria','Fluxos sob controlo.','href="#/pagamentos"'],
    ['cobranca','Acompanhar para recuperar.','href="#/cobrancas"'],
    ['cliente','O seu crédito, com clareza.','href="#/meus-pedidos"'],
  ];
  const sendAction = (action,extra={}) => {
    const el = {dataset:{action,...extra},classList:{contains(){return false;}}};
    listeners.click({target:{closest(){return el;}}});
  };
  for(const [id,heading,link] of roles){
    sendAction('select-role',{role:id});
    assert.match(rendered,new RegExp(heading.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
    assert.ok(rendered.includes(link),`${id}: faltou ligação de navegação`);
    assert.equal(store['jcf-demo-role'],id);
    if(id==='cliente'){
      assert.ok(!rendered.includes('href="#/utilizadores"'));
      assert.ok(!rendered.includes('href="#/clientes"'));
      globalThis.location.hash='#/utilizadores';listeners.hashchange();
      assert.equal(globalThis.location.hash,'/dashboard','cliente não pode navegar para equipa');
      assert.ok(!rendered.includes('Equipa & acessos'));
      globalThis.location.hash='#/meus-pedidos';listeners.hashchange();
      assert.match(rendered,/As minhas solicitações/);
    }
    sendAction('switch-role');
    assert.match(rendered,/UMA PLATAFORMA, SEIS EXPERIÊNCIAS/);
    assert.equal(store['jcf-demo-role'],undefined);
  }
  delete globalThis.document;delete globalThis.window;delete globalThis.location;delete globalThis.sessionStorage;
});
