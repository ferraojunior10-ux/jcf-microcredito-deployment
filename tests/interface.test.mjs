import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const base = new URL('../dist/', import.meta.url);
test('o build fornece entrada, CSS e JavaScript', async () => {
  const html = await readFile(new URL('index.html', base), 'utf8');
  const css = await readFile(new URL('public/styles.css', base), 'utf8');
  const js = await readFile(new URL('app.js', base), 'utf8');
  assert.match(html, /JCF Microcrédito/);
  assert.match(html, /src="\/app.js"/);
  assert.match(css, /@media\(max-width:760px\)/);
  assert.match(js, /Painel de controlo/);
  assert.ok(fileURLToPath(base).includes('dist'));
});
test('o dashboard é gerado e os principais módulos existem', async () => {
  let rendered = '';
  globalThis.document = {
    getElementById: id => id === 'app' ? {set innerHTML(html){rendered=html;}} : null,
    addEventListener: () => {},
  };
  const listeners = {};
  globalThis.window = {addEventListener:(event,fn)=>{listeners[event]=fn;},scrollTo:()=>{}};
  globalThis.location = {hash:'#/dashboard'};
  await import('../dist/app.js?smoke=1');
  assert.match(rendered, /Painel de controlo/);
  assert.match(rendered, /Carteira em aberto/);
  assert.match(rendered, /href="#\/clientes"/);
  assert.match(rendered, /Solicitações/);
  assert.match(rendered, /Pagamentos/);
  assert.match(rendered, /Relatórios/);
  for (const [route,title] of [
    ['clientes','Gestão de clientes'], ['solicitacoes','Solicitações de crédito'],
    ['emprestimos','Carteira de empréstimos'], ['pagamentos','Pagamentos'],
    ['cobrancas','Gestão de cobranças'], ['garantias','Garantias'],
    ['contratos','Contratos'], ['relatorios','Relatórios'],
    ['utilizadores','Equipa & acessos'], ['definicoes','Definições'],
  ]) {
    globalThis.location.hash = '#/' + route;
    listeners.hashchange();
    assert.ok(rendered.includes(title), `Falhou a rota ${route}`);
  }
  delete globalThis.document;
  delete globalThis.window;
  delete globalThis.location;
});
