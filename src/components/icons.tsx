import type { ReactNode } from 'react'

interface IconProps {
  className?: string
}

function Icon({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="1.25rem"
      height="1.25rem"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

export function HomeIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M3 12l9-9 9 9" />
      <path d="M5 10v10a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V10" />
    </Icon>
  )
}

export function ProjectsIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </Icon>
  )
}

export function ContactIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22 6 12 13 2 6" />
    </Icon>
  )
}

export function GithubIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7a3.37 3.37 0 0 0-.94 2.61V21" />
    </Icon>
  )
}

export function LinkedinIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V8h4v2a6 6 0 0 1 2-2z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </Icon>
  )
}

export function EmailIcon({ className }: IconProps) {
  return <ContactIcon className={className} />
}

export function ExternalLinkIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </Icon>
  )
}

export function GamesIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="2" y="6" width="20" height="12" rx="4" />
      <path d="M7 10v4" />
      <path d="M5 12h4" />
      <path d="M15 11h.01" />
      <path d="M18 13h.01" />
    </Icon>
  )
}

export function ArticlesIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <polyline points="14 3 14 9 20 9" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </Icon>
  )
}

export function ExperimentsIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M9 3h6" />
      <path d="M10 3v6L4.7 18.1A1.5 1.5 0 0 0 6 20.5h12a1.5 1.5 0 0 0 1.3-2.4L14 9V3" />
      <path d="M7.5 15h9" />
    </Icon>
  )
}

/*
 * Os pictogramas da navegação do tema Game.
 *
 * A referência usa pictogramas preenchidos, e não de traço. Cada um é
 * desenhado com `fill` e sem `stroke`, e por isso o `svg` precisa de
 * `fill="currentColor"`.
 *
 * A forma de cada um foi copiada da referência: a mala de ferramentas com
 * pega, o grupo de três pessoas com uma à frente, a engrenagem de oito
 * dentes com o furo, o livro aberto com o fólio visível, a porta de saída
 * com a seta e o botão de_power_.
 *
 * Os ícones de traço continuam a ser os das secções e dos contactos, e a
 * marca não muda. Só a navegação do tema Game usa estes.
 */
function SolidIcon({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="1.25rem"
      height="1.25rem"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

/*
 * A mala de ferramentas: corpo largo, tampa e pega em arco.
 */
export function HomeSolidIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      <path d="M9.4 2.2h5.2c.9 0 1.7.6 2 1.5l.4 1.1h3.3a2.3 2.3 0 0 1 2.3 2.3v11.6a2.3 2.3 0 0 1-2.3 2.3H3.7a2.3 2.3 0 0 1-2.3-2.3V7.1a2.3 2.3 0 0 1 2.3-2.3h3.4l.4-1.1c.3-.9 1.1-1.5 2-1.5m0 1.9c-.3 0-.5.2-.6.5l-.2.6h6.8l-.2-.6c-.1-.3-.3-.5-.6-.5zM3.7 6.8a.4.4 0 0 0-.4.4v11.6c0 .2.2.4.4.4h16.6c.2 0 .4-.2.4-.4V7.2a.4.4 0 0 0-.4-.4h-2.2v1.6H6V6.8z" />
      <path d="M9.5 13.1h5a.9.9 0 0 1 .9.9v.6a.9.9 0 0 1-.9.9h-5a.9.9 0 0 1-.9-.9v-.6a.9.9 0 0 1 .9-.9m0 1.7v.1h5v-.1z" />
    </SolidIcon>
  )
}

/*
 * O grupo de pessoas: uma figura grande à frente, e duas atrás.
 */
export function ProjectsSolidIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      <path d="M8.3 4.6a2.4 2.4 0 0 1 3 2.3c0 .5-.2 1-.5 1.4 1.5.5 2.6 1.9 2.6 3.6v5.3H4.9v-5.3c0-1.7 1.1-3.1 2.6-3.6a2.4 2.4 0 0 1-.2-1.4zM8 6.4a.5.5 0 0 0-.4.9c.1 0 .2.1.4.1s.3 0 .4-.1a.5.5 0 0 0-.4-.9M8 9.5c-1.4 0-2.6 1.1-2.6 2.5v4.4h5.2V12c0-1.4-1.2-2.5-2.6-2.5" />
      <path d="M2.2 8.4a1.8 1.8 0 0 1 2.3 1.7c0 .4-.1.7-.3 1 .9.4 1.5 1.3 1.5 2.4v4.7H.9v-4.7c0-1.1.6-2 1.5-2.4a1.8 1.8 0 0 1-.2-1zm.4 2.6c.3 0 .5-.2.5-.4 0-.3-.2-.5-.5-.5s-.5.2-.5.5c0 .2.2.4.5.4m19.2-2.6a1.8 1.8 0 0 1 1.7 1.9c0 .4-.1.7-.3 1 .9.4 1.5 1.3 1.5 2.4v4.7h-4.7v-4.7c0-1.1.6-2 1.5-2.4a1.8 1.8 0 0 1-.2-1zm.4 2.6c.3 0 .5-.2.5-.4 0-.3-.2-.5-.5-.5s-.5.2-.5.5c0 .2.2.4.5.4" />
    </SolidIcon>
  )
}

/*
 * A engrenagem: oito dentes, com o furo no meio.
 */
export function ContactSolidIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      <path d="M10.6 1.4h2.8l.4 2.2c.5.2 1 .4 1.4.7l2-1.1 2 3.4-1.8 1.4c0 .3.1.5.1.8s0 .5-.1.8l1.8 1.4-2 3.4-2-1.1c-.4.3-.9.5-1.4.7l-.4 2.2h-2.8l-.4-2.2c-.5-.2-1-.4-1.4-.7l-2 1.1-2-3.4 1.8-1.4c0-.3-.1-.5-.1-.8s0-.5.1-.8L3.5 6.6l2-3.4 2 1.1c.4-.3.9-.5 1.4-.7zM12 6.9a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2m0 1.9a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4" />
    </SolidIcon>
  )
}

/*
 * O livro aberto: duas páginas e o fólio na base.
 */
export function GamesSolidIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      <path d="M12 6.2C10.3 4.7 7.9 4 5 4a.8.8 0 0 0-.8.8v12.6c0 .5.4.9.9.9 2.5 0 4.6.6 6.1 1.8a.8.8 0 0 0 1 0c1.5-1.2 3.6-1.8 6.1-1.8.5 0 .9-.4.9-.9V4.8A.8.8 0 0 0 18.3 4c-2.9 0-5.3.7-6.3 2.2m-1.1.9c.9-1 2.7-1.6 4.8-1.7v12.3c-1.5-.1-2.8-.5-3.8-1.2zm6-.1V5.4c-1.1.1-2 .4-2.8 1v12.1c1-.7 2.3-1.1 3.8-1.2z" />
    </SolidIcon>
  )
}

/*
 * A porta de saída com a seta a atravessá-la. É de traço, e não cheio:
 * na referência é um contorno.
 */
export function ArticlesSolidIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      <path d="M9.4 2.6h6.9c1.3 0 2.4 1.1 2.4 2.4v5.1h-2V5c0-.2-.2-.4-.4-.4H9.4c-.2 0-.4.2-.4.4v14c0 .2.2.4.4.4h6.9c.2 0 .4-.2.4-.4v-5.1h2V19c0 1.3-1.1 2.4-2.4 2.4H9.4A2.4 2.4 0 0 1 7 19V5a2.4 2.4 0 0 1 2.4-2.4m-1.5 9.6 3.5 3.5-1.4 1.4L7.4 14.5H13v2H7.4l2.6 2.5-1.4 1.4-3.5-3.5a1 1 0 0 1 0-1.4" />
    </SolidIcon>
  )
}

/*
 * O botão de_power_: um anel aberto no topo, com a barra vertical.
 */
export function ExperimentsSolidIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      <path d="M11.2 1.6h1.6v9.1h-1.6zM12 3.9a8.6 8.6 0 1 1-6.1 2.5l1.1 1.1a7 7 0 1 0 10 0l1.1-1.1A8.6 8.6 0 0 1 12 3.9" />
    </SolidIcon>
  )
}

/*
 * A seta do item activo: um triângulo vazado, que aponta para a direita.
 * Só aparece no tema Game, e é o marcador da referência.
 *
 * O triângulo é largo e baixo, como o da referência, e o traço é
 * grosso.
 */
export function ActiveArrowIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 28 24"
      width="1.7rem"
      height="1.55rem"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 2.5 25 12 3 21.5Z" />
    </svg>
  )
}
