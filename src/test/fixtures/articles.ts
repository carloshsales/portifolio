import type { Article } from '../../types'

// Artigos de teste, fictícios. Não são conteúdo do utilizador: só os testes os importam.
export const articles: Article[] = [
  {
    title: 'Artigo de teste',
    description:
      'Artigo fictício sobre estrutura de componentes de interface, com exemplos de composição e estados vazios.',
    technologies: ['Biblioteca de teste', 'Linguagem de teste'],
    publishedAt: '2026-02',
    url: 'https://artigos.dominio-teste.test/artigo-de-teste',
  },
  {
    title: 'Notas de teste',
    description:
      'Notas fictícias sobre organização de um código de produção, usadas apenas nos testes.',
    technologies: ['Ferramenta de teste'],
    publishedAt: '2026-07',
    url: 'https://artigos.dominio-teste.test/notas-de-teste',
  },
]
