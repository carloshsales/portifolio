import { games as content } from '../content/games'
import type { Game } from '../types'

const URL_PROTOCOLS = ['https://', 'http://']

function normalizeText(value: string): string | undefined {
  const text = value.trim()

  return text === '' ? undefined : text
}

function normalizeUrl(value: string | undefined): string | undefined {
  if (value === undefined) {
    return undefined
  }

  const url = value.trim()

  return URL_PROTOCOLS.some((protocol) => url.startsWith(protocol)) ? url : undefined
}

function normalizeGame(game: Game): Game | undefined {
  const title = normalizeText(game.title)
  const description = normalizeText(game.description)
  const status = normalizeText(game.status)
  const technologies = game.technologies
    .map((technology) => technology.trim())
    .filter((technology) => technology !== '')
  const repositoryUrl = normalizeUrl(game.repositoryUrl)
  const liveUrl = normalizeUrl(game.liveUrl)

  if (
    title === undefined ||
    description === undefined ||
    status === undefined ||
    technologies.length === 0
  ) {
    return undefined
  }

  return {
    title,
    description,
    technologies,
    status,
    ...(repositoryUrl === undefined ? {} : { repositoryUrl }),
    ...(liveUrl === undefined ? {} : { liveUrl }),
  }
}

// Ponto de importação estável para os jogos.
// Remove jogos sem título, descrição, estado ou tecnologias, remove tecnologias
// vazias e remove URLs vazias ou sem protocolo http:// ou https://.
export const games: Game[] = content
  .map(normalizeGame)
  .filter((game): game is Game => game !== undefined)
