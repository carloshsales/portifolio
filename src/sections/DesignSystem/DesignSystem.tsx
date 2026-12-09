import { useState } from 'react'
import { BadgeSquare } from '../../components/BadgeSquare'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { CatalogSample, CatalogSection } from '../../components/CatalogSection'
import { Chip } from '../../components/Chip'
import { DriftLines } from '../../components/DriftLines'
import { EmptyState } from '../../components/EmptyState'
import { MediaFrame } from '../../components/MediaFrame'
import { Starfield } from '../../components/Starfield'
import globalsCss from '../../styles/globals.css?raw'
import comumCss from '../../styles/themes/comum.css?raw'
import tokensCss from '../../styles/tokens.css?raw'
import styles from './DesignSystem.module.css'

interface Token {
  name: string
  value: string
}

const TOKEN_DECLARATION = /(--[\w-]+)\s*:\s*([^;]+);/g

function parseTokens(...sources: string[]): Token[] {
  const tokens = new Map<string, string>()

  for (const source of sources) {
    for (const match of source.matchAll(TOKEN_DECLARATION)) {
      const name = match[1]
      const value = match[2]?.trim()

      if (name !== undefined && value !== undefined && value !== '') {
        tokens.set(name, value)
      }
    }
  }

  return Array.from(tokens, ([name, value]) => ({ name, value }))
}

function tokenValue(name: string): string {
  return TOKENS.find((token) => token.name === name)?.value ?? ''
}

const TOKENS = parseTokens(tokensCss, globalsCss, comumCss)
const COLOR_TOKENS = TOKENS.filter(({ name }) => name.startsWith('--color-'))
const SPACE_TOKENS = TOKENS.filter(({ name }) => /^--space-\d+$/.test(name))
const LAYOUT_TOKENS = TOKENS.filter(({ name }) => name.startsWith('--layout-'))
const RADIUS_TOKENS = TOKENS.filter(({ name }) => name.includes('radius'))
const TRACKING_TOKENS = TOKENS.filter(({ name }) => name.startsWith('--tracking-'))

interface TypeSpecimen {
  token: string
  leading: string
  family: '--font-display' | '--font-body'
  sample: string
}

const TYPE_SPECIMENS: readonly TypeSpecimen[] = [
  {
    token: '--text-display-xl',
    leading: '--leading-display-xl',
    family: '--font-display',
    sample: 'Título de secção',
  },
  {
    token: '--text-display-lg',
    leading: '--leading-display-lg',
    family: '--font-display',
    sample: 'Título compacto',
  },
  {
    token: '--text-display-md',
    leading: '--leading-display-md',
    family: '--font-display',
    sample: 'Navegação e cartão',
  },
  {
    token: '--text-display-sm',
    leading: '--leading-display-sm',
    family: '--font-display',
    sample: 'Linha de habilidade',
  },
  {
    token: '--text-body-lg',
    leading: '--leading-body-lg',
    family: '--font-body',
    sample: 'Nome e introdução',
  },
  {
    token: '--text-body',
    leading: '--leading-body',
    family: '--font-body',
    sample: 'Descrição e conteúdo',
  },
  {
    token: '--text-body-sm',
    leading: '--leading-body-sm',
    family: '--font-body',
    sample: 'Estado e legenda',
  },
  {
    token: '--text-label',
    leading: '--leading-label',
    family: '--font-body',
    sample: 'Botão, etiqueta e metadado',
  },
]

interface ContrastPair {
  foreground: string
  background: string
  ratio: string
  usage: string
}

const CONTRASTS: readonly ContrastPair[] = [
  {
    foreground: '--color-text',
    background: '--color-bg',
    ratio: '16,29:1',
    usage: 'Texto principal',
  },
  {
    foreground: '--color-accent',
    background: '--color-bg',
    ratio: '10,68:1',
    usage: 'Destaque e ligações',
  },
  {
    foreground: '--color-accent-bright',
    background: '--color-bg',
    ratio: '13,78:1',
    usage: 'Hover e estrelas',
  },
  {
    foreground: '--color-text-muted',
    background: '--color-bg',
    ratio: '9,64:1',
    usage: 'Texto secundário',
  },
  {
    foreground: '--color-text-subtle',
    background: '--color-bg',
    ratio: '5,04:1',
    usage: 'Texto terciário',
  },
  {
    foreground: '--color-on-accent',
    background: '--color-accent',
    ratio: '10,68:1',
    usage: 'Texto sobre lima',
  },
  {
    foreground: '--color-line-strong',
    background: '--color-bg',
    ratio: '3,44:1',
    usage: 'Linha forte, não textual',
  },
  {
    foreground: '--color-line',
    background: '--color-bg',
    ratio: '1,81:1',
    usage: 'Divisória, não textual',
  },
]

const ACCESSIBILITY_REQUIREMENTS = [
  'Foco visível em todas as rotas.',
  'Alvos de toque com o mínimo definido em --touch-target-min.',
  'Um único h1 por página.',
  'Ligação de salto para o conteúdo.',
  'aria-current na página e na secção.',
  'O estado ativo tem régua, não só cor.',
  'prefers-reduced-motion respeitado.',
  'Linhas e estrelas com aria-hidden.',
] as const

const TOP_NAV_ITEMS = ['INÍCIO', 'CONTATO', 'SOBRE MIM'] as const
const SIDE_NAV_ITEMS = ['INÍCIO', 'PROJETOS', 'JOGOS', 'ARTIGOS', 'EXPERIMENTOS'] as const

const PRIMITIVE_STATES = ['default', 'hover', 'focus', 'active', 'disabled'] as const

function NotDefined() {
  return <span className={styles.notDefined}>—</span>
}

export function DesignSystem() {
  const [isPaused, setIsPaused] = useState(false)

  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.title}>DESIGN SYSTEM</h1>
        <p className={styles.lead}>
          Os tokens, a tipografia, as primitivas e o movimento que compõem a identidade Comum.
        </p>
      </header>

      <CatalogSection
        id="fundamentos"
        title="Fundamentos"
        description="A paleta da identidade, com os valores declarados no tema."
      >
        <CatalogSample label="Paleta" token="--color-*">
          <ul className={styles.swatches}>
            {COLOR_TOKENS.map(({ name, value }) => (
              <li key={name} className={styles.swatch}>
                <span
                  className={styles.swatchColor}
                  style={{ background: `var(${name})` }}
                  aria-hidden="true"
                />
                <code className={styles.tokenName}>{name}</code>
                <span className={styles.tokenValue}>{value}</span>
              </li>
            ))}
          </ul>
        </CatalogSample>
      </CatalogSection>

      <CatalogSection
        id="tipografia"
        title="Tipografia"
        description="As duas famílias, a escala por papel e o espaçamento entre letras."
      >
        <CatalogSample label="New Amsterdam" token="--font-display">
          <p className={styles.displaySpecimen}>Design system</p>
        </CatalogSample>

        <CatalogSample label="Barlow" token="--font-body">
          <p className={styles.bodySpecimen}>
            Texto de interface e de apoio, usado em descrições, legendas e metadados.
          </p>
        </CatalogSample>

        <CatalogSample label="Escala tipográfica" token="--text-*">
          <ul className={styles.typeList}>
            {TYPE_SPECIMENS.map(({ token, leading, family, sample }) => (
              <li key={token} className={styles.typeRow}>
                <code className={styles.tokenName}>{token}</code>
                <span
                  className={family === '--font-display' ? styles.displayType : styles.bodyType}
                  style={{ fontSize: `var(${token})`, lineHeight: `var(${leading})` }}
                >
                  {sample}
                </span>
              </li>
            ))}
          </ul>
        </CatalogSample>

        <CatalogSample label="Tracking" token="--tracking-*">
          <ul className={styles.trackingList}>
            {TRACKING_TOKENS.map(({ name, value }) => (
              <li key={name} className={styles.trackingRow}>
                <code className={styles.tokenName}>{name}</code>
                <span style={{ letterSpacing: `var(${name})` }}>Tipografia</span>
                <span className={styles.tokenValue}>{value}</span>
              </li>
            ))}
          </ul>
        </CatalogSample>
      </CatalogSection>

      <CatalogSection
        id="espaco-e-forma"
        title="Espaço e forma"
        description="A escala de espaçamento, as medidas da grelha, os raios e as réguas."
      >
        <CatalogSample label="Escala de espaço" token="--space-*">
          <ul className={styles.spaceList}>
            {SPACE_TOKENS.map(({ name, value }) => (
              <li key={name} className={styles.spaceRow}>
                <code className={styles.tokenName}>{name}</code>
                <span
                  className={styles.spaceBar}
                  style={{ width: `var(${name})` }}
                  aria-hidden="true"
                />
                <span className={styles.tokenValue}>{value}</span>
              </li>
            ))}
          </ul>
        </CatalogSample>

        <CatalogSample label="Grelha e medidas" token="--layout-*">
          <dl className={styles.tokenList}>
            {LAYOUT_TOKENS.map(({ name, value }) => (
              <div key={name} className={styles.tokenRow}>
                <dt>
                  <code className={styles.tokenName}>{name}</code>
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </CatalogSample>

        <CatalogSample label="Raios" token="--*radius*">
          <ul className={styles.radiusList}>
            {RADIUS_TOKENS.map(({ name, value }) => (
              <li key={name} className={styles.radiusItem}>
                <span
                  className={styles.radiusSample}
                  style={{ borderRadius: `var(${name})` }}
                  aria-hidden="true"
                />
                <code className={styles.tokenName}>{name}</code>
                <span className={styles.tokenValue}>{value}</span>
              </li>
            ))}
          </ul>
        </CatalogSample>

        <CatalogSample label="Réguas" token="--rule-thickness">
          <ul className={styles.ruleList}>
            <li className={styles.ruleRow}>
              <code className={styles.tokenName}>--rule-thickness</code>
              <span className={styles.ruleThin} aria-hidden="true" />
              <span className={styles.tokenValue}>{tokenValue('--rule-thickness')}</span>
            </li>
            <li className={styles.ruleRow}>
              <code className={styles.tokenName}>--rule-thickness-strong</code>
              <span className={styles.ruleStrong} aria-hidden="true" />
              <span className={styles.tokenValue}>{tokenValue('--rule-thickness-strong')}</span>
            </li>
          </ul>
        </CatalogSample>
      </CatalogSection>

      <CatalogSection
        id="primitivas"
        title="Primitivas"
        description="Os componentes reutilizados na aplicação, com os estados que cada um define."
      >
        <div className={styles.tableScroll}>
          <table className={styles.stateTable}>
            <caption className={styles.tableCaption}>
              Estados das primitivas. O travessão assinala um estado não definido no componente.
            </caption>
            <thead>
              <tr>
                <th scope="col">Primitiva</th>
                {PRIMITIVE_STATES.map((state) => (
                  <th key={state} scope="col">
                    {state}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Button</th>
                <td className={styles.stateCell}>
                  <Button variant="primary">Botão</Button>
                </td>
                <td className={styles.stateCell}>
                  <Button variant="primary" className={styles.buttonHover}>
                    Botão
                  </Button>
                </td>
                <td className={styles.stateCell}>
                  <Button variant="primary" className={styles.buttonFocus}>
                    Botão
                  </Button>
                </td>
                <td className={styles.stateCell}>
                  <Button variant="primary" className={styles.buttonActive}>
                    Botão
                  </Button>
                </td>
                <td className={styles.stateCell}>
                  <Button variant="primary" disabled>
                    Botão
                  </Button>
                </td>
              </tr>

              <tr>
                <th scope="row">Chip</th>
                <td className={styles.stateCell}>
                  <Chip>Etiqueta</Chip>
                </td>
                <td className={styles.stateCell}>
                  <Chip className={styles.chipHover}>Etiqueta</Chip>
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
                <td className={styles.stateCell}>
                  <Chip disabled>Etiqueta</Chip>
                </td>
              </tr>

              <tr>
                <th scope="row">Card</th>
                <td className={styles.stateCell}>
                  <Card>
                    <span className={styles.cardTitle}>Cartão</span>
                    <span className={styles.cardText}>Descrição breve.</span>
                  </Card>
                </td>
                <td className={styles.stateCell}>
                  <Card className={styles.cardHover}>
                    <span className={styles.cardTitle}>Cartão</span>
                    <span className={styles.cardText}>Descrição breve.</span>
                  </Card>
                </td>
                <td className={styles.stateCell}>
                  <Card className={styles.cardFocus}>
                    <span className={styles.cardTitle}>Cartão</span>
                    <span className={styles.cardText}>Descrição breve.</span>
                  </Card>
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
                <td className={styles.stateCell}>
                  <Card disabled>
                    <span className={styles.cardTitle}>Cartão</span>
                    <span className={styles.cardText}>Descrição breve.</span>
                  </Card>
                </td>
              </tr>

              <tr>
                <th scope="row">BadgeSquare</th>
                <td className={styles.stateCell}>
                  <BadgeSquare>01</BadgeSquare>
                </td>
                <td className={styles.stateCell}>
                  <BadgeSquare className={styles.badgeHover}>01</BadgeSquare>
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
                <td className={styles.stateCell}>
                  <BadgeSquare disabled>01</BadgeSquare>
                </td>
              </tr>

              <tr>
                <th scope="row">MediaFrame</th>
                <td className={styles.stateCell}>
                  <MediaFrame alt="Média de exemplo" className={styles.stateMedia} />
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
              </tr>

              <tr>
                <th scope="row">EmptyState</th>
                <td className={styles.stateCell}>
                  <EmptyState
                    title="Sem conteúdo"
                    description="Aguardando postagem."
                    className={styles.stateEmpty}
                  />
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
                <td className={styles.stateCell}>
                  <NotDefined />
                </td>
                <td className={styles.stateCell}>
                  <EmptyState
                    title="Sem conteúdo"
                    description="Aguardando postagem."
                    disabled
                    className={styles.stateEmpty}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className={styles.note}>
          O estado <code>focus</code> do <code>Card</code> corresponde a <code>focus-within</code>.
          Os estados são mostrados de forma estática para comparação; na aplicação são ativados pela
          interação.
        </p>
      </CatalogSection>

      <CatalogSection
        id="navegacao"
        title="Navegação"
        description="Amostras visuais da barra superior e da navegação lateral, com os tokens da identidade."
      >
        <CatalogSample label="Barra superior" token="--text-display-md">
          <ul className={styles.topNavSample} aria-label="Amostra da barra superior">
            {TOP_NAV_ITEMS.map((label, index) => (
              <li key={label} className={index === 0 ? styles.topNavActive : styles.topNavLink}>
                {label}
              </li>
            ))}
          </ul>
        </CatalogSample>

        <CatalogSample label="Navegação lateral" token="--text-display-xl">
          <ol className={styles.sideNavSample} aria-label="Amostra da navegação lateral">
            {SIDE_NAV_ITEMS.map((label, index) => (
              <li key={label} className={index === 0 ? styles.sideNavActive : styles.sideNavLink}>
                {label}
              </li>
            ))}
          </ol>
        </CatalogSample>

        <p className={styles.note}>
          Amostras estáticas. Os componentes reais são <code>TopNav</code> e <code>SideNav</code>.
        </p>
      </CatalogSection>

      <CatalogSection
        id="movimento"
        title="Movimento"
        description="Linhas e estrelas da identidade, com uma alternativa estática acionada pelo botão."
      >
        <div className={styles.motionControls}>
          <Button
            variant="secondary"
            aria-pressed={isPaused}
            onClick={() => setIsPaused((current) => !current)}
          >
            {isPaused ? 'Retomar movimento' : 'Pausar movimento'}
          </Button>
          <p className={styles.note} aria-live="polite">
            {isPaused ? 'Versão estática.' : 'Versão animada.'}
          </p>
        </div>

        <div className={styles.motionStage} data-paused={isPaused ? 'true' : 'false'}>
          <DriftLines className={styles.motionSample} />
          <Starfield className={styles.motionSample} />
        </div>
      </CatalogSection>

      <CatalogSection
        id="acessibilidade"
        title="Acessibilidade"
        description="Contrastes medidos, foco visível e requisitos aplicados à identidade."
      >
        <CatalogSample label="Contrastes medidos" token="WCAG 2.x">
          <div className={styles.tableScroll}>
            <table className={styles.contrastTable}>
              <caption className={styles.tableCaption}>
                Pares de texto e fundo medidos sobre a superfície principal.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Par</th>
                  <th scope="col">Razão</th>
                  <th scope="col">Uso</th>
                </tr>
              </thead>
              <tbody>
                {CONTRASTS.map(({ foreground, background, ratio, usage }) => (
                  <tr key={`${foreground}-${background}`}>
                    <th scope="row">
                      <code>{foreground}</code> sobre <code>{background}</code>
                    </th>
                    <td>{ratio}</td>
                    <td>{usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CatalogSample>

        <CatalogSample label="Requisitos" token="--focus-ring-width">
          <ul className={styles.requirementList}>
            {ACCESSIBILITY_REQUIREMENTS.map((requirement) => (
              <li key={requirement} className={styles.requirementItem}>
                {requirement}
              </li>
            ))}
          </ul>
        </CatalogSample>

        <CatalogSample label="Foco" token="--focus-ring-width">
          <Button variant="secondary" className={styles.buttonFocus}>
            Foco visível
          </Button>
        </CatalogSample>
      </CatalogSection>

      <CatalogSection
        id="tokens"
        title="Tokens"
        description="Todos os tokens globais da identidade Comum, com o nome e o valor declarado."
      >
        <div className={styles.tableScroll}>
          <table className={styles.tokenTable}>
            <caption className={styles.tableCaption}>
              Tokens globais declarados em tokens.css, globals.css e themes/comum.css.
            </caption>
            <thead>
              <tr>
                <th scope="col">Nome</th>
                <th scope="col">Valor</th>
              </tr>
            </thead>
            <tbody>
              {TOKENS.map(({ name, value }) => (
                <tr key={name}>
                  <th scope="row">
                    <code>{name}</code>
                  </th>
                  <td>
                    <code>{value}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CatalogSection>
    </div>
  )
}
