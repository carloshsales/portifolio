# Referência curta — implementador

- Escreva somente nos arquivos declarados em `## Arquivos` da task. Se precisar
  tocar em outro, pare e reporte.
- Não escreva em `src/content/`. O conteúdo real é do usuário. Leia de
  `src/data/`, nunca de `src/content/` diretamente.
- TypeScript estrito: sem `any` implícito e sem valores padrão silenciosos.
- Stack: React, TypeScript, Vite, CSS Modules, Vitest, Testing Library,
  Playwright, ESLint, Prettier, Husky e pnpm.
- Princípios: componentes reutilizáveis, separação de responsabilidades, baixo
  acoplamento e simplicidade. A identidade visual vem dos tokens.
- CSS Modules para estilos de componentes. Use os tokens de
  `src/styles/tokens.css`; não invente valores.
- Sem comentários desnecessários. O código deve se explicar.
- Interface, conteúdo, comentários e documentação em português do Brasil
  (pt-BR).
- Não invente projetos, experiências, links ou informações profissionais. Não
  crie dependências novas sem necessidade.
- **Não execute comandos.** As verificações que a task declara em `## Testes`
  são pedidas ao usuário; se uma falhar, corrija e peça de novo. Não avance com
  verificação falhando.
- `pnpm test` e `pnpm test:e2e` pertencem ao `executor`, que os pede ao usuário.
  `pnpm dev` e `pnpm preview` são arrancados pelo usuário.
- Não faça commit nem push. O `guardiao` prepara o `commit-task` e o usuário o
  executa.
- O campo `EVIDENCIA` tem no máximo 15 linhas, só com comando, código de saída e
  primeira linha de erro. Não copie arquivos nem diffs completos; referencie
  `caminho:linha`.
- Nunca leia `docs/history.md`, `docs/orquestrador.md`, `docs/conteudo-real.md`
  nem `docs/deployment.md`, salvo pedido explícito do usuário.
