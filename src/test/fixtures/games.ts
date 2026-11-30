import type { Game } from '../../types'

// Jogos de teste, fictícios. Não são conteúdo do utilizador: só os testes os importam.
export const games: Game[] = [
  {
    title: 'Jogo de teste',
    description:
      'Protótipo de jogo de tabuleiro com turnos alternados e regras verificáveis, usado apenas nos testes.',
    technologies: ['Motor de teste', 'Linguagem de teste'],
    status: 'em desenvolvimento',
    repositoryUrl: 'https://github.dominio-teste.test/ana-ferreira-teste/jogo-de-teste',
    liveUrl: 'https://jogo-de-teste.dominio-teste.test',
  },
  {
    title: 'Protótipo de teste',
    description:
      'Protótipo de jogo de plataforma com salto e colisão, sem ligação pública, usado apenas nos testes.',
    technologies: ['Motor de teste'],
    status: 'concluído',
  },
]
