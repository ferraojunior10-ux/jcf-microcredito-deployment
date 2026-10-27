# JCF Microcrédito — checklist antes de uso operacional

O frontend atualmente publicado é **apenas uma demonstração**. Backend, base de dados e infraestrutura operacional não estão implementados. Antes de gerir microcrédito real, concluir, testar e auditar pelo menos:

- [ ] Definir modelos, regras de negócio, produtos e planos de contas adequados à JCF.
- [ ] Implementar backend/API com autorização por operação; não confiar apenas na interface.
- [ ] Implementar PostgreSQL com migrações, integridade referencial, backups e restauro testado.
- [ ] Implementar identidades, MFA, gestão de sessões e permissões por função.
- [ ] Isolar dados de clientes e aplicar princípio de menor privilégio.
- [ ] Registos de auditoria confiáveis e imutáveis por operador e operação.
- [ ] Encriptação, consentimento, retenção e proteção de dados pessoais.
- [ ] Rever taxas, capital, juros, amortização, mora, arredondamentos e reversões.
- [ ] Contratos jurídicos, aprovações e gestão segura de documentos.
- [ ] Pagamentos com webhooks verificados, idempotência e reconciliação.
- [ ] Transações atómicas e tratamento de falhas para evitar duplicações/desfasamentos.
- [ ] Testes unitários, integração, end-to-end, carga, segurança e recuperação.
- [ ] Observabilidade, alertas, resposta a incidentes e procedimentos de operação.
- [ ] Revisão jurídica/regulatória em Moçambique antes de operar.

**Bloqueio:** até estas condições estarem satisfeitas, não registar clientes reais nem usar movimentos da interface como comprovativos financeiros.
