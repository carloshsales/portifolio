export type SocialIcon = 'github' | 'linkedin' | 'email'

export interface SocialLink {
  label: string
  url: string
  icon: SocialIcon
}

export interface Profile {
  name: string
  role: string
  summary: string
  /**
   * Apresentação longa da página "Sobre mim", dividida em parágrafos.
   *
   * A última entrada é a frase de encerramento e é apresentada com ênfase.
   * Quando ausente ou vazia, a página recorre ao `summary`.
   */
  about?: string[]
  photoUrl: string
  location: string
  social: SocialLink[]
}

export interface Project {
  title: string
  description: string
  technologies: string[]
  repositoryUrl?: string
  liveUrl?: string
}

/**
 * Como a habilidade se relaciona com este projecto.
 *
 * - `applied` — a habilidade é usada neste projecto. Recebe o rótulo
 *   "Aplicado nesse Portfólio".
 * - `experienced` — a habilidade é conhecida e usada noutros contextos,
 *   mas não é usada neste projecto. Não recebe rótulo: o texto `usage`
 *   descreve a experiência, não uma aplicação aqui.
 */
export type SkillApplication = 'applied' | 'experienced'

export interface Skill {
  name: string
  /** O que a habilidade é. */
  description: string
  /** Como a habilidade é usada neste projecto. */
  usage: string
  /** A relação da habilidade com este projecto. */
  application: SkillApplication
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

/**
 * Um jogo ou protótipo de desenvolvimento de jogos.
 *
 * O campo `status` descreve o estado real do trabalho, e não um nível de
 * proficiência de quem o fez.
 */
export interface Game {
  title: string
  description: string
  technologies: string[]
  /** O estado real do jogo ou protótipo, como "em desenvolvimento". */
  status: string
  repositoryUrl?: string
  liveUrl?: string
}

/**
 * Um artigo sobre desenvolvimento de software.
 *
 * A data é uma data de publicação em formato `AAAA-MM`, e não um momento.
 */
export interface Article {
  title: string
  description: string
  technologies: string[]
  /** A data de publicação, em formato `AAAA-MM`. */
  publishedAt: string
  /** A ligação ao artigo, com `https://` ou `http://`. */
  url: string
}

/**
 * Um experimento: protótipo, prova de conceito ou estudo técnico.
 *
 * Tem os mesmos campos do `Project`, porque um experimento é uma prova de
 * conceito com as mesmas características de apresentação.
 */
export interface Experiment {
  title: string
  description: string
  technologies: string[]
  repositoryUrl?: string
  liveUrl?: string
}
