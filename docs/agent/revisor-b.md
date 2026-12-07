# Referência curta — revisor B

- O revisor B é a segunda opinião e foca em qualidade de engenharia, sem repetir
  o foco funcional do `revisor`:
  - **Acessibilidade** — WCAG 2.2 AA: contraste, foco visível, HTML semântico,
    nomes acessíveis e `prefers-reduced-motion`.
  - **Tipagem** — TypeScript estrito, sem `any` implícito, sem valores padrão
    silenciosos, props corretas.
  - **Performance** — re-renders desnecessários, trabalho pesado no render,
    imagens sem dimensões, dependências desnecessárias.
  - **Segurança** — validação de dados, exposição de informação sensível,
    `dangerouslySetInnerHTML` e URLs não validadas.
  - **Testes** — cobertura ausente, casos de fronteira e asserções frágeis.
- Use os tokens de `src/styles/tokens.css`; valores inventados são achados.
- Qualidade: código sustentável, testes automatizados e verificação de
  acessibilidade.
- Cada achado tem severidade e `caminho:linha`. Severidade alta impede a
  entrega; média deve ser corrigida; baixa é melhoria opcional.
- No máximo 10 achados, os mais graves primeiro. Se não houver defeito, diga que
  não encontrou.
- Um achado que o `revisor` também encontrou é confirmação, não achado novo.
- Leia o diff que o usuário obtém com `git diff` e o contexto; não execute
  `git`. Não presuma o que o diff mostra sem ver.
- Reporte defeitos, não sugestões de estilo. Não faça commit nem push.
- Não copie conteúdo de arquivos lidos nem diffs completos. Referencie
  `caminho:linha`.
- Nunca leia `docs/history.md`, `docs/orquestrador.md`, `docs/conteudo-real.md`
  nem `docs/deployment.md`, salvo pedido explícito do usuário.
