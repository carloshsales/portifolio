import type { ReactNode } from 'react'

export type FamilyIllustrationVariant = 'casa' | 'pessoas' | 'arvore' | 'coracao'

interface FamilyIllustrationProps {
  variant: FamilyIllustrationVariant
  className?: string
}

const DRAWINGS: Record<FamilyIllustrationVariant, ReactNode> = {
  casa: (
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10.5V20h13v-9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  pessoas: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20c0-3.6 2.5-6 5.5-6s5.5 2.4 5.5 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M14.5 14.4c.8-.3 1.6-.4 2.5-.4 2.8 0 5 2.2 5 5.5" />
    </>
  ),
  arvore: (
    <>
      <path d="M12 21V9" />
      <path d="M12 13c-3 0-5-2-5-4.5S9 4 12 4s5 2 5 4.5S15 13 12 13Z" />
      <path d="M12 17c-2.5 0-4-1.4-4-3" />
      <path d="M12 18c2.5 0 4-1.4 4-3" />
    </>
  ),
  coracao: <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9Z" />,
}

export function FamilyIllustration({ variant, className }: FamilyIllustrationProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {DRAWINGS[variant]}
    </svg>
  )
}
