import { experiments as content } from '../content/experiments'
import type { Experiment } from '../types'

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

function normalizeExperiment(experiment: Experiment): Experiment | undefined {
  const title = normalizeText(experiment.title)
  const description = normalizeText(experiment.description)
  const technologies = experiment.technologies
    .map((technology) => technology.trim())
    .filter((technology) => technology !== '')
  const repositoryUrl = normalizeUrl(experiment.repositoryUrl)
  const liveUrl = normalizeUrl(experiment.liveUrl)

  if (title === undefined || description === undefined || technologies.length === 0) {
    return undefined
  }

  return {
    title,
    description,
    technologies,
    ...(repositoryUrl === undefined ? {} : { repositoryUrl }),
    ...(liveUrl === undefined ? {} : { liveUrl }),
  }
}

// Ponto de importação estável para os experimentos.
// Remove experimentos sem título, descrição ou tecnologias, remove tecnologias
// vazias e remove URLs vazias ou sem protocolo http:// ou https://.
export const experiments: Experiment[] = content
  .map(normalizeExperiment)
  .filter((experiment): experiment is Experiment => experiment !== undefined)
