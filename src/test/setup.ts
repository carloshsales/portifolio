import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'

/**
 * O duplo de `IntersectionObserver`.
 *
 * O jsdom não implementa o observador de interseção, e a navegação por
 * âncoras depende dele para saber qual é a secção visível. O duplo guarda
 * os alvos observados e expõe `intersect`, para que um teste possa
 * simular a secção que entra na faixa activa.
 */

interface ObservedTarget {
  element: Element
  callback: IntersectionObserverCallback
  options: IntersectionObserverInit
}

const observed: ObservedTarget[] = []

/**
 * Uma entrada de observador para um elemento.
 *
 * O rect é o do elemento, e a interseção é a que o duplo decide.
 */
function entryFor(element: Element, isIntersecting: boolean): IntersectionObserverEntry {
  return {
    boundingClientRect: element.getBoundingClientRect(),
    intersectionRatio: isIntersecting ? 1 : 0,
    intersectionRect: element.getBoundingClientRect(),
    isIntersecting,
    rootBounds: null,
    target: element,
    time: 0,
  }
}

class IntersectionObserverMock implements IntersectionObserver {
  readonly root: Element | Document | null
  readonly rootMargin: string
  readonly thresholds: ReadonlyArray<number>
  readonly scrollMargin: string

  /**
   * Os alvos observados por esta instância.
   *
   * Cada observador guarda os seus, para que `disconnect` de um não
   * desligue os alvos de outro.
   */
  private readonly targets: Element[] = []

  constructor(
    private readonly callback: IntersectionObserverCallback,
    options: IntersectionObserverInit = {},
  ) {
    this.root = (options.root as Element | Document | null) ?? null
    this.rootMargin = options.rootMargin ?? '0px'
    this.scrollMargin = (options as { scrollMargin?: string }).scrollMargin ?? '0px'
    this.thresholds = Array.isArray(options.threshold)
      ? options.threshold
      : [options.threshold ?? 0]
  }

  observe(element: Element): void {
    if (!this.targets.includes(element)) {
      this.targets.push(element)
    }

    observed.push({ element, callback: this.callback, options: { root: this.root } })

    /*
     * Um observador real notifica o estado inicial de cada alvo
     * observado. O duplo notifica o estado inicial assim que o alvo é
     * observado: o primeiro observado é o que está no topo da página, e
     * é o que está visível quando a página abre.
     */
    this.notify()
  }

  /**
   * Notifica o estado de todos os alvos, agrupado.
   */
  private notify(): void {
    const entries = this.targets.map((element) => entryFor(element, element === this.first()))

    if (entries.length > 0) {
      this.callback(entries, this as unknown as IntersectionObserver)
    }
  }

  /**
   * O alvo que o duplo considera estar na faixa activa.
   *
   * É o primeiro observado: é o que está no topo da página, e é o que
   * está visível quando a página abre.
   */
  private first(): Element | undefined {
    return this.targets[0]
  }

  unobserve(element: Element): void {
    const index = this.targets.indexOf(element)

    if (index >= 0) {
      this.targets.splice(index, 1)
    }

    const observedIndex = observed.findIndex((target) => target.element === element)

    if (observedIndex >= 0) {
      observed.splice(observedIndex, 1)
    }
  }

  disconnect(): void {
    for (const element of this.targets) {
      const index = observed.findIndex((target) => target.element === element)

      if (index >= 0) {
        observed.splice(index, 1)
      }
    }

    this.targets.length = 0
  }

  takeRecords(): IntersectionObserverEntry[] {
    return []
  }
}

/**
 * Simula a entrada de um elemento na faixa activa do observador.
 *
 * O elemento indicado é notificado como intersectado, e todos os outros
 * como não intersectados. A notificação chega agrupada, como chega a de
 * um observador real.
 */
function intersect(element: Element): void {
  const observers = new Set<ObservedTarget>()

  for (const target of observed) {
    observers.add(target)
  }

  for (const target of observers) {
    const entries = observed
      .filter((candidate) => candidate.callback === target.callback)
      .map((candidate) => entryFor(candidate.element, candidate.element === element))

    target.callback(entries, target.options as unknown as IntersectionObserver)
  }
}

declare global {
  interface Window {
    __intersect__?: (element: Element) => void
  }
}

beforeEach(() => {
  observed.length = 0

  window.IntersectionObserver = IntersectionObserverMock as unknown as typeof IntersectionObserver
  window.__intersect__ = intersect
})

afterEach(() => {
  observed.length = 0

  window.__intersect__ = undefined
})
