import { GRID_RE } from '../registry.ts'
import { cardRenderers } from './card.ts'
import type { DirectiveRenderer } from './context.ts'
import { faqRenderers } from './faq.ts'
import { imageRenderers } from './image.ts'
import { cellRenderers, grid } from './grid.ts'
import { linkButtonRenderers } from './linkButton.ts'
import { youtubeRenderers } from './youtube.ts'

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
} from './context.ts'
