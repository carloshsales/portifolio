import type { Experiment } from '../../types'

// Experimentos de teste, fictícios. Não são conteúdo do utilizador: só os testes os importam.
export const experiments: Experiment[] = [
  {
    title: 'Experimento de teste',
    description:
      'Prova de conceito fictícia de uma cache em memória, com medição de tempo de leitura e escrita.',
    technologies: ['Linguagem de teste', 'Ferramenta de teste'],
    repositoryUrl: 'https://github.dominio-teste.test/ana-ferreira-teste/experimento-de-teste',
    liveUrl: 'https://experimento-de-teste.dominio-teste.test',
  },
  {
    title: 'Estudo de teste',
    description:
      'Estudo fictício de viabilidade sobre renderização do lado do servidor, usado apenas nos testes.',
    technologies: ['Biblioteca de teste'],
  },
]
