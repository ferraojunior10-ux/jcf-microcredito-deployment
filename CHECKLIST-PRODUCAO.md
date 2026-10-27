# JCF Microcrédito — Checklist de produção operacional

A versão entregue é **publicável como demonstração**. Para gestão de microcrédito real é obrigatório concluir, testar e auditar:

- [ ] Definir modelos, regras de negócio e planos de contas adequados à JCF.
- [ ] Backend com API e autorização por operação, não apenas interface.
- [ ] PostgreSQL com migrações, integridade referencial, backups e plano de restauro testado.
- [ ] Identidades, autenticação MFA, sessões e permissões (admin, analista, caixa, cobrança e auditoria).
- [ ] Registos de auditoria confiáveis e imutáveis, trilho por operador e operação.
- [ ] Encriptação, políticas de retenção, consentimento e proteção de dados pessoais.
- [ ] Regras financeiras precisas: taxas, capital, juros, planos de amortização, multa/mora, arredondamentos e reversões.
- [ ] Contratos jurídicos, aprovações e gestão segura de documentos.
- [ ] Integração de pagamentos com webhooks verificados, idempotência e reconciliação financeira.
- [ ] Tratamento de erros e transações atómicas para evitar duplicações/desfasamentos.
- [ ] Testes unitários, de integração, end-to-end, carga, segurança e recuperação.
- [ ] Observabilidade, alertas, acesso privado administrativo e resposta a incidentes.
- [ ] Revisão jurídica/regulatória em Moçambique antes de operar.

**Bloqueio:** até estas condições estarem satisfeitas, não cadastrar clientes reais nem usar os movimentos de pagamento da interface como comprovativos financeiros.
