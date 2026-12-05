import { addVitePlugin, defineNuxtModule } from '@nuxt/kit'
import MagicString from 'magic-string'

type SourceRange = { start: number, end: number }

function sliceSourceRanges(ranges: SourceRange[], start: number, end: number): SourceRange[] {
  const result: SourceRange[] = []
  let offset = 0

  for (const range of ranges) {
    const length = range.end - range.start
    const overlapStart = Math.max(start, offset)
    const overlapEnd = Math.min(end, offset + length)

    if (overlapStart < overlapEnd) {
      result.push({
        start: range.start + overlapStart - offset,
        end: range.start + overlapEnd - offset,
      })
    }

    offset += length
    if (offset >= end) break
  }

  return result
}

function findCommentRanges(code: string): SourceRange[] {
  const ranges: SourceRange[] = []
  let cursor = 0

  while (true) {
    const start = code.indexOf('<!--', cursor)
    if (start === -1) break

    const closing = code.indexOf('-->', start + 4)
    const end = closing === -1 ? code.length : closing + 3
    ranges.push({ start, end })
    cursor = end
  }

  return ranges
}

export function stripHtmlComments(source: string): { code: string, ranges: SourceRange[] } {
  let code = source
  let sourceRanges: SourceRange[] = source.length ? [{ start: 0, end: source.length }] : []
  const removed: SourceRange[] = []

  while (true) {
    const comments = findCommentRanges(code)
    if (!comments.length) break

    let cursor = 0
    let nextCode = ''
    const nextRanges: SourceRange[] = []

    for (const comment of comments) {
      nextCode += code.slice(cursor, comment.start)
      nextRanges.push(...sliceSourceRanges(sourceRanges, cursor, comment.start))
      removed.push(...sliceSourceRanges(sourceRanges, comment.start, comment.end))
      cursor = comment.end
    }

    nextCode += code.slice(cursor)
    nextRanges.push(...sliceSourceRanges(sourceRanges, cursor, code.length))
    code = nextCode
    sourceRanges = nextRanges
  }

  removed.sort((left, right) => left.start - right.start)
  const merged: SourceRange[] = []
  for (const range of removed) {
    const previous = merged.at(-1)
    if (previous && range.start <= previous.end) previous.end = Math.max(previous.end, range.end)
    else merged.push({ ...range })
  }

  return { code, ranges: merged }
}

/**
 * This module removes HTML comments from Vue files.
 *
 * Comments are rendered in the DOM, which can cause issues with some transitions and
 * can cause hydration issues, so we remove them.
 */
export default defineNuxtModule({
  meta: {
    name: 'purge-comments',
  },
  setup(options, nuxt) {
    addVitePlugin({
      name: 'purge-comments',
      enforce: 'pre',
      transform: (code, id) => {
        if (!id.endsWith('.vue') || !code.includes('<!--')) {
          return
        }

        const result = stripHtmlComments(code)
        if (!result.ranges.length) return

        const s = new MagicString(code)
        for (const range of result.ranges) s.remove(range.start, range.end)

        return {
          code: result.code,
          map:
            nuxt.options.sourcemap
            && s.generateMap({ source: id, includeContent: true }),
        }
      },
    })
  },
})
