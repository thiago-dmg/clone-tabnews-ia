# AGENTS.md

## Convenções

- Todo o conteúdo é em português (pt-BR)
- Next.js com App Router
- Versões fixas (`--save-exact`)
- JavaScript puro: sem TypeScript, sem `next.config.js`
- ESLint com `eslint-config-next/core-web-vitals` (`eslint.config.mjs`)
- Node 24

## Comandos

- `npm run dev -- -H 0.0.0.0 -p 3000`: servidor de desenvolvimento
- `npm run build`: build de produção (use para validar as mudanças)
- `npm start`: roda o build
- `npm run lint`: roda o ESLint
- `npm run format`: formata o código com o Prettier
- Hook de pre-commit (Husky + lint-staged) roda ESLint e Prettier nos arquivos em stage

## Ambiente

- Roda em GitHub Codespaces. A porta 3000 fica acessível em `https://<CODESPACE_NAME>-3000.app.github.dev/`

## Preferências

- Fazer sempre o mais simples possível, com o mínimo de código necessário
- Seguir as convenções modernas do Next.js
- Só fazer commit e push quando for pedido; os commits vão direto na `main`
- Mensagens de commit em português
