import { useMemo, useState } from 'react'
import { cn } from '../lib/cn'
import { LabSelect } from '../lib/labControls'
import { ComponentLabPage } from './ComponentLabPage'
import { tokensLabCode, tokensLabQa, tokensLabUsage } from './labTabDocs'
import {
  TOKEN_CATALOG_COUNTS,
  TOKEN_COMPONENT_GROUPS,
  TOKEN_PRIMITIVE_GROUPS,
  TOKEN_SEMANTIC_GROUPS,
  TOKEN_SHADOW_GROUPS,
  type TokenCatalogEntry,
  type TokenCatalogGroup,
} from './tokensLabData'

type TokensView = 'primitive' | 'semantic' | 'component' | 'shadow'

const VIEW_OPTIONS: { value: TokensView; label: string }[] = [
  { value: 'primitive', label: `Primitive (${TOKEN_CATALOG_COUNTS.primitive})` },
  { value: 'semantic', label: `Semantic (${TOKEN_CATALOG_COUNTS.semantic})` },
  { value: 'component', label: `Component (${TOKEN_CATALOG_COUNTS.component})` },
  { value: 'shadow', label: `Shadow (${TOKEN_CATALOG_COUNTS.shadow})` },
]

/** Figma Semantic color group order (Name · Light · Dark). */
const SEMANTIC_COLOR_ORDER = [
  'color/bg',
  'color/surface',
  'color/text',
  'color/border',
  'color/action',
  'color/status',
  'color/icon',
  'color/badges-and-inline-messages',
  'color/input',
  'color/progress',
]

function isColorToken(token: TokenCatalogEntry) {
  return token.type === 'color' || token.cssVar.startsWith('--color-')
}

/** Figma path `color/dark/950` → `--color-dark-950` for mode swatches. */
function cssVarFromAlias(alias: string | null | undefined): string | null {
  if (!alias) return null
  const parts = alias
    .replace(/^colors\//, 'color/')
    .split('/')
    .map((p) =>
      p
        .trim()
        .replace(/\s*-\s*/g, '-')
        .replace(/\s+/g, '-')
        .replace(/[^a-zA-Z0-9_-]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, ''),
    )
    .filter(Boolean)
  if (!parts.length) return null
  return `--${parts.join('-')}`
}

function sortSemanticGroups(groups: TokenCatalogGroup[]) {
  return [...groups].sort((a, b) => {
    const ai = SEMANTIC_COLOR_ORDER.indexOf(a.id)
    const bi = SEMANTIC_COLOR_ORDER.indexOf(b.id)
    if (ai >= 0 && bi >= 0) return ai - bi
    if (ai >= 0) return -1
    if (bi >= 0) return 1
    return a.id.localeCompare(b.id)
  })
}

function ModeValue({
  alias,
  value,
  color,
}: {
  alias?: string | null
  value?: string | null
  color: boolean
}) {
  const swatchVar = color ? cssVarFromAlias(alias) : null
  const label = alias ? (
    <span>
      → <code className="text-[var(--color-text-primary)]">{alias}</code>
    </span>
  ) : value ? (
    <span className="font-mono">{value}</span>
  ) : (
    <span className="opacity-40">—</span>
  )

  return (
    <div className="flex min-w-0 items-center gap-2">
      {swatchVar ? (
        <span
          className="inline-block h-6 w-6 shrink-0 rounded-[var(--radius-sm)] border border-solid border-[var(--color-border-subtle)]"
          style={{ background: `var(${swatchVar})` }}
          aria-hidden
        />
      ) : null}
      <span className="min-w-0 break-all text-[11px] text-[var(--color-text-muted)]">{label}</span>
    </div>
  )
}

function TokenRow({ token, showDark }: { token: TokenCatalogEntry; showDark: boolean }) {
  const color = isColorToken(token)
  return (
    <tr className="border-b border-solid border-[var(--color-border-subtle)] last:border-b-0">
      <td className="py-2.5 pr-3 align-middle">
        <div className="min-w-0">
          <code className="break-all text-[11px] text-[var(--color-text-primary)]">{token.path}</code>
          <code className="mt-0.5 block break-all text-[10px] text-[var(--color-text-secondary)]">
            {token.cssVar}
          </code>
        </div>
      </td>
      <td className="py-2.5 pr-3 align-middle">
        <ModeValue alias={token.alias} value={token.value} color={color} />
      </td>
      {showDark ? (
        <td className="py-2.5 align-middle">
          <ModeValue alias={token.darkAlias} value={token.darkValue} color={color} />
        </td>
      ) : null}
    </tr>
  )
}

function TokenGroupTable({ group, showDark }: { group: TokenCatalogGroup; showDark: boolean }) {
  return (
    <section className="space-y-3 border-b border-solid border-[var(--color-border-subtle)] py-8 last:border-b-0">
      <h3
        className={cn(
          'm-0',
          '[font:var(--type-heading-bold)] [letter-spacing:var(--type-heading-bold-tracking)]',
          'text-[var(--color-text-primary)]',
        )}
      >
        {group.label}
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-solid border-[var(--color-border-default)] text-[10px] uppercase tracking-wide text-[var(--color-text-secondary)]">
              <th className="pb-2 pr-3 font-semibold">Name</th>
              <th className="pb-2 pr-3 font-semibold">{showDark ? 'Light' : 'Value'}</th>
              {showDark ? <th className="pb-2 font-semibold">Dark</th> : null}
            </tr>
          </thead>
          <tbody>
            {group.tokens.map((token) => (
              <TokenRow key={token.path} token={token} showDark={showDark} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function TokensCatalog({
  groups,
  showDark,
}: {
  groups: TokenCatalogGroup[]
  showDark: boolean
}) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-solid border-[var(--color-border-default)]',
        'bg-[var(--color-surface-primary)] px-6 py-2 shadow-[var(--shadow-xs)] sm:px-8',
      )}
    >
      {groups.map((group) => (
        <TokenGroupTable key={group.id} group={group} showDark={showDark} />
      ))}
    </div>
  )
}

export function TokensLab() {
  const [view, setView] = useState<TokensView>('semantic')

  const groups = useMemo(() => {
    if (view === 'primitive') return TOKEN_PRIMITIVE_GROUPS
    if (view === 'component') return TOKEN_COMPONENT_GROUPS
    if (view === 'shadow') return TOKEN_SHADOW_GROUPS
    return sortSemanticGroups(TOKEN_SEMANTIC_GROUPS)
  }, [view])

  return (
    <ComponentLabPage
      qa={tokensLabQa}
      title="Tokens"
      description={
        <div>
          <p className="m-0 mb-4">
            Full catalog of Figma-exported Primitive, Semantic, Component, and Shadow tokens used by the ACE lab.
          </p>
          <ul className="m-0 list-disc space-y-1.5 pb-1 pl-5">
            <li>
              <strong className="text-[var(--screening-text-primary)]">Primitive</strong>: the basic building blocks:
              exact colors, spacing sizes, corner roundness, and font sizes. Think of these as the paint cans and
              measuring sticks. You usually don’t pick them in the product; they feed the layers below.
            </li>
            <li>
              <strong className="text-[var(--screening-text-primary)]">Semantic</strong>: same variables as Figma’s
              Semantic collection, with <strong className="text-[var(--screening-text-primary)]">Light</strong> and{' '}
              <strong className="text-[var(--screening-text-primary)]">Dark</strong> mode columns (e.g.{' '}
              <code className="text-[var(--screening-text-primary)]">color/bg/primary</code>). Prefer these when
              styling the product.
            </li>
            <li>
              <strong className="text-[var(--screening-text-primary)]">Shadow</strong>: single-layer elevation from
              the Shadows collection (<code className="text-[var(--screening-text-primary)]">shadow/xs</code> through{' '}
              <code className="text-[var(--screening-text-primary)]">shadow/xl</code>, plus{' '}
              <code className="text-[var(--screening-text-primary)]">shadow/toggle-knob</code>).
            </li>
            <li>
              <strong className="text-[var(--screening-text-primary)]">Component</strong>: values tied to a specific UI
              piece, for example a button’s corner radius, an icon’s size, or a field’s padding. Use these when that
              component should own its own look.
            </li>
          </ul>
        </div>
      }
      examplesToolbar={
        <LabSelect
          label="Token layer"
          value={view}
          onChange={setView}
          options={VIEW_OPTIONS}
          className="w-full max-w-[16rem]"
        />
      }
      examples={<TokensCatalog groups={groups} showDark={view === 'semantic' || view === 'component'} />}
      code={tokensLabCode}
      usage={tokensLabUsage}
      variables={
        <ul className="m-0 list-disc space-y-2 pl-5 text-[var(--color-text-muted)]">
          <li>
            Figma path → CSS:{' '}
            <code className="text-[var(--color-text-primary)]">color/action/primary</code> →{' '}
            <code className="text-[var(--color-text-primary)]">--color-action-primary</code>
          </li>
          <li>
            Generated data:{' '}
            <code className="text-[var(--color-text-primary)]">src/pages/tokensLabData.ts</code> (Light + Dark from{' '}
            <code className="text-[var(--color-text-primary)]">Semantic/*.tokens.json</code>)
          </li>
          <li>
            Runtime theme:{' '}
            <code className="text-[var(--color-text-primary)]">[data-theme=&apos;dark&apos;]</code> on{' '}
            <code className="text-[var(--color-text-primary)]">&lt;html&gt;</code>
          </li>
        </ul>
      }
    />
  )
}
