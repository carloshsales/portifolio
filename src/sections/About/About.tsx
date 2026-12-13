import type { ReactNode } from 'react'
import { Section } from '../../components/Section'
import { profile } from '../../data/profile'
import styles from './About.module.css'

/**
 * Tecnologias e termos que ajudam a leitura profissional do texto.
 *
 * Vivem aqui como configuração de apresentação, e não como conteúdo do
 * perfil: o texto continua a ser a única fonte de verdade. Quando o
 * `profile.aboutHighlights` for preenchido, essa lista tem precedência.
 */
const DEFAULT_HIGHLIGHTS = [
  'desenvolvedor de software',
  'fullstack',
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'Supabase',
  'desenvolvimento de aplicações web',
  'Inteligência Artificial',
  'IA',
  'Cursor',
  'OpenCode',
  'Codex',
  'engenharia de contexto',
  'desenvolvimento orientado a especificações',
  'SDD',
  'orquestração de agentes',
  'arquitetura de aplicações',
  'arquitetura',
  'desenvolvimento backend',
  'backend',
  'engenharia de software',
  'testes',
  'boas práticas',
  'refatorar código',
  'documentação',
  'qualidade técnica',
] as const

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function buildPattern(keywords: readonly string[]): RegExp | null {
  const terms = Array.from(new Set(keywords.map((keyword) => keyword.trim()).filter(Boolean)))
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)

  if (terms.length === 0) {
    return null
  }

  return new RegExp(`(?<![\\p{L}\\p{N}])(${terms.join('|')})(?![\\p{L}\\p{N}])`, 'giu')
}

function highlight(text: string, keywords: readonly string[]): ReactNode {
  const pattern = buildPattern(keywords)

  if (pattern === null) {
    return text
  }

  const nodes: ReactNode[] = []
  let cursor = 0

  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0

    if (start > cursor) {
      nodes.push(text.slice(cursor, start))
    }

    nodes.push(
      <mark key={`${start}-${match[0]}`} className={styles.keyword}>
        {match[0]}
      </mark>,
    )

    cursor = start + match[0].length
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor))
  }

  return nodes
}

export function About({
  width = 'narrow',
  minHeight = 'viewport',
  alignWithHeader = false,
}: {
  width?: 'narrow' | 'wide'
  minHeight?: 'viewport' | 'auto'
  alignWithHeader?: boolean
}) {
  const hasRole = profile.role.trim() !== ''
  const hasSummary = profile.summary.trim() !== ''
  const paragraphs = profile.about ?? []
  const hasAbout = paragraphs.length > 0
  const highlights =
    profile.aboutHighlights === undefined || profile.aboutHighlights.length === 0
      ? DEFAULT_HIGHLIGHTS
      : profile.aboutHighlights

  return (
    <Section
      id="sobre-mim"
      title="Sobre mim"
      headingLevel={1}
      width={width}
      minHeight={minHeight}
      alignWithHeader={alignWithHeader}
    >
      {hasRole ? <p className={styles.role}>{profile.role}</p> : null}

      {hasAbout ? (
        <div
          className={`${styles.bio} ${styles.columns}`}
          data-align-with-header={alignWithHeader ? 'true' : undefined}
        >
          {paragraphs.map((paragraph, index) => {
            const isLead = index === 0
            const isClosing = index === paragraphs.length - 1
            const content = highlight(paragraph, highlights)

            return (
              <p
                key={paragraph}
                className={styles.paragraph}
                data-lead={isLead ? 'true' : undefined}
                data-closing={isClosing ? 'true' : undefined}
              >
                {isClosing ? <strong>{content}</strong> : content}
              </p>
            )
          })}
        </div>
      ) : hasSummary ? (
        <p className={styles.bio}>{highlight(profile.summary, highlights)}</p>
      ) : null}
    </Section>
  )
}
