# AGENTS.md

## Convenções

- Todo o conteúdo é em português (pt-BR)
- Next.js com App Router
- Versões fixas (`--save-exact`)
- JavaScript puro: sem TypeScript, sem `next.config.js`
- ESLint com `eslint-config-next/core-web-vitals` (`eslint.config.mjs`)
- Node 26 (`engines` do `package.json` e `.nvmrc`)

## Comandos

- `npm run dev -- -H 0.0.0.0 -p 3000`: servidor de desenvolvimento
- `npm run build`: build de produção (use para validar as mudanças)
- `npm start`: roda o build
- `npm run lint`: roda o ESLint
- `npm run format`: formata o código com o Prettier
- `npm test`: sobe o banco, espera ele ficar pronto, inicia o servidor e roda os testes E2E (Vitest)
- Hook de pre-commit (Husky + lint-staged) roda ESLint e Prettier nos arquivos em stage

## Ambiente

- Roda em GitHub Codespaces. A porta 3000 fica acessível em `https://<CODESPACE_NAME>-3000.app.github.dev/`

## Preferências

- Fazer sempre o mais simples possível, com o mínimo de código necessário
- Seguir as convenções modernas do Next.js
- Só fazer commit e push quando for pedido
- Seguir o GitHub Flow: criar a branch a partir da `main` atualizada (`git switch main && git pull`), abrir PR e fazer o merge com o CI passando
- Depois do merge, apagar a branch local e a remota
- Mensagens de commit em português

## Testes

- Toda rota precisa de um teste E2E em `tests/`, espelhando o caminho da rota (ex.: `tests/api/v1/status.test.js`)
- O teste E2E acessa o servidor e o banco de verdade, sem mocks
