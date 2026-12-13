import type { Family, FamilyMember } from '../types'

// Conteúdo da secção "Família", na página "Sobre mim".
// Cada membro tem nome, parentesco, uma descrição curta e a imagem em
// `public/images/familia/`. O apelido é opcional.
// Ver `docs/conteudo-real.md` para o inventário do que é necessário.
export const family: Family = {
  title: 'Família',
  subtitle: 'O lado pessoal',
  description: 'As pessoas e os animais que fazem parte da minha vida.',
}

export const familyMembers: FamilyMember[] = [
  {
    name: 'Jecielly Mota',
    relationship: 'Esposa',
    nickname: 'Jecy',
    link: {
      label: 'Product Designer',
      url: 'https://www.jeciellymota.studio/',
    },
    description:
      'A melhor Product Designer do mundo! 💜 Trabalha na TOTVS e é apaixonada por design, ama ler, passar um tempinho no Instagram, comer chocolate e se aventurar pelos jogos mobile e MMORPGs (sim, eu fiz isso com ela 😂). Mas, acima de tudo, é a pessoa que esteve comigo nos melhores e piores dias, que compartilha sonhos, aventuras e até algumas loucuras. Alguém que torna a vida mais leve e especial simplesmente por estar ao meu lado. ❤️',
    imageUrl: '/images/familia/Jecy.png',
  },
  {
    name: 'Pandora',
    relationship: 'Gatinha',
    nickname: 'Dodora ou Gato Zóião',
    description:
      'Carinhosa, não rejeita carinho na barriga, gosta muito de pedir comida e não é muito sociável.',
    imageUrl: '/images/familia/Pandora.png',
  },
  {
    name: 'Lisa',
    relationship: 'Cachorrinha',
    nickname: 'Princesa',
    description:
      'Gosta muito de brincar e passear, mas também adora invadir o espaço alheio. Afinal, ela é a verdadeira dona do sofá!',
    imageUrl: '/images/familia/Lisa.png',
  },
  {
    name: 'Júpiter',
    relationship: 'Gatinho',
    nickname: 'Juju',
    description:
      'Extremamente carinhoso, apaixonado por atenção e com aqueles picos de energia clássicos de um gato laranja. Adora brincar, receber carinho e participar de absolutamente tudo. Não deixa ninguém em paz, afinal, se ele está acordado, todo mundo também precisa estar!',
    imageUrl: '/images/familia/Jupiter.png',
  },
]
