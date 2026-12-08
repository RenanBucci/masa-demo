# MASA — demonstração pública

Um recorte interativo de portfólio inspirado no MASA, projeto de atendimento e automação de vendas com agentes. A interface mostra uma conversa e as etapas de análise, estratégia e resposta.

> **Esta é uma simulação determinística.** Não utiliza um modelo de linguagem, não se conecta a contas de clientes, não envia mensagens e não é o sistema de produção. Os agentes deste repositório são implementações simplificadas com regras locais; não são os agentes LangGraph privados do projeto original.

## Como executar

Requer Node.js 20 ou superior. Não há dependências para instalar.

```bash
npm start
```

Abra [http://localhost:3000](http://localhost:3000). Para testar a lógica: `npm test`.

## Arquitetura

```text
Navegador (public/) → POST /api/chat → servidor Node.js (src/server.js)
                                      → análise → estratégia → resposta (src/agents.js)
```

O MASA original reúne uma interface React, API Express e agentes Python orquestrados com LangGraph. Esta versão pública recria apenas um fluxo representativo em uma aplicação independente, sem dados ou integrações do ambiente privado. Não implementa autenticação, persistência, WhatsApp, pagamentos ou conexão real com LLMs. O servidor escuta apenas no computador local e não foi preparado para produção na internet.

## Estrutura

- `public/`: interface de chat e visualização do fluxo.
- `src/server.js`: servidor HTTP e validação da entrada.
- `src/agents.js`: etapas simuladas e roteamento determinístico.
- `test/`: testes dos caminhos principais.
