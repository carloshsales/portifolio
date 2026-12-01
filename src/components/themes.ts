/**
 * Os temas do portfólio.
 *
 * A lista é a fonte de verdade dos temas existentes. O `ThemeSwitcher`
 * mostra-os, e o atributo `data-theme` no `html` escolhe o activo.
 */

export const THEME_STORAGE_KEY = 'portfolio-theme'

export interface Theme {
  id: string
  label: string
  implemented: boolean
}

/**
 * Os temas, pela ordem de apresentação.
 *
 * `implemented` distingue os temas que existem dos temas anunciados.
 * Só um tema implementado pode ser escolhido: os restantes aparecem no
 * menu, desativados, e cada um é implementado numa task própria.
 */
export const THEMES: readonly Theme[] = [
  { id: 'comum', label: 'Comum', implemented: true },
  { id: 'game', label: 'Game', implemented: true },
  { id: 'quadrinhos-hq', label: 'Quadrinhos HQ', implemented: false },
  { id: 'vaporwave', label: 'Vaporwave', implemented: false },
  { id: 'blueprint', label: 'Blueprint', implemented: false },
]

/** O tema usado quando não há preferência guardada, ou quando a guardada não é válida. */
export const DEFAULT_THEME_ID = 'comum'

/**
 * Se um identificador corresponde a um tema que existe.
 *
 * Só os temas implementados são aceites: um valor guardado que aponte para
 * um tema por implementar é ignorado, e o tema por omissão é usado.
 */
export function isThemeId(value: unknown): value is string {
  return (
    typeof value === 'string' && THEMES.some((theme) => theme.id === value && theme.implemented)
  )
}

/** O tema com o identificador dado, ou o tema por omissão. */
export function resolveTheme(value: unknown): Theme {
  if (!isThemeId(value)) {
    return THEMES.find((theme) => theme.id === DEFAULT_THEME_ID) as Theme
  }

  return THEMES.find((theme) => theme.id === value) as Theme
}
