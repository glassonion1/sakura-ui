import { GRID_RE } from '../registry.js'
import { cardRenderers } from './card.js'
import type { DirectiveRenderer } from './context.js'
import { faqRenderers } from './faq.js'
import { imageRenderers } from './image.js'
import { cellRenderers, grid } from './grid.js'
import { linkButtonRenderers } from './linkButton.js'
import { youtubeRenderers } from './youtube.js'

const BY_NAME: Record<string, DirectiveRenderer> = {
  ...cardRenderers,
  ...cellRenderers,
  ...faqRenderers,
  ...imageRenderers,
  ...youtubeRenderers,
  ...linkButtonRenderers
}

/**
 * `grid-cols-N` is the one name that is not a name but a shape, so it is looked
 * for after the others rather than listed among them.
 */
export const findRenderer = (name: string): DirectiveRenderer | undefined =>
  BY_NAME[name] ?? (GRID_RE.test(name) ? grid : undefined)

export type {
  DirectiveContext,
  DirectiveRenderer,
  Parser,
  RendererOptions
} from './context.js'
