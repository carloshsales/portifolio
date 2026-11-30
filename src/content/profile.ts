import type { Profile } from '../types'

// Conteúdo do utilizador.
// Ver `docs/conteudo-real.md` para o inventário do que é necessário.
export const profile: Profile = {
  name: 'Carlos Henrique Sales da Silva',
  role: 'Desenvolvedor Full Stack',
  summary:
    'Valorizo ambientes que incentivam a curiosidade, a evolução profissional e a exploração de novas tecnologias. Gosto de transformar ideias em soluções reais, experimentar possibilidades e usar a tecnologia para resolver problemas. Acredito em desenvolver soluções bem estruturadas, buscando equilíbrio entre produtividade, boas práticas e qualidade técnica. Também valorizo a liberdade para propor ideias, assumir responsabilidades, compartilhar conhecimento e construir resultados em equipe.',
  photoUrl: '/images/foto-perfil.jpg',
  location: 'Jacobina - Bahia',
  social: [
    {
      label: 'GitHub',
      url: 'https://github.com/carloshsales/',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/carloshsales/',
      icon: 'linkedin',
    },
    {
      label: 'Email',
      url: 'mailto:carlosh.sales@outlook.com',
      icon: 'email',
    },
  ],
}
