import { articles as content } from '../content/articles'
import type { Article } from '../types'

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

function normalizeArticle(article: Article): Article | undefined {
  const title = normalizeText(article.title)
  const description = normalizeText(article.description)
  const publishedAt = normalizeText(article.publishedAt)
  const url = normalizeUrl(article.url)
  const technologies = article.technologies
    .map((technology) => technology.trim())
    .filter((technology) => technology !== '')

  if (
    title === undefined ||
    description === undefined ||
    publishedAt === undefined ||
    url === undefined ||
    technologies.length === 0
  ) {
    return undefined
  }

  return {
    title,
    description,
    technologies,
    publishedAt,
    url,
  }
}

// Ponto de importação estável para os artigos.
// Remove artigos sem título, descrição, data de publicação, ligação ou
// tecnologias, remove tecnologias vazias e remove ligações sem protocolo
// http:// ou https://.
export const articles: Article[] = content
  .map(normalizeArticle)
  .filter((article): article is Article => article !== undefined)
