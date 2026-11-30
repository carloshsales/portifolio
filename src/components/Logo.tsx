interface LogoProps {
  className?: string
}

/**
 * A marca do portfólio: as iniciais do nome.
 *
 * O SVG é inline e escreve com `currentColor`, para que herde a cor do
 * texto que o rodeia. Quando o tema passar a ter um modo claro, basta
 * mudar o token da cor do texto e a marca acompanha: não há cor fixa
 * neste ficheiro.
 *
 * O SVG é decorativo: o nome completo é o texto acessível da marca, e
 * as iniciais não são anunciadas.
 */
export function Logo({ className }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      width="1.5rem"
      height="1.5rem"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <text
        x="20"
        y="20"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        fontFamily="var(--font-heading)"
        fontSize="16"
        fontWeight="700"
        letterSpacing="0.5"
      >
        CH
      </text>
    </svg>
  )
}
