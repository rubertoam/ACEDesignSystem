import { cn } from '../lib/cn'
import { labExampleSectionClass } from '../lib/labExampleSection'
import { ComponentLabPage } from './ComponentLabPage'
import { dropShadowsLabCode, dropShadowsLabQa, dropShadowsLabUsage } from './labTabDocs'
type ShadowRow = {
  title: string
  spec: string
  cssVar: string
}

const SHADOW_ROWS: ShadowRow[] = [
  { title: 'Shadow (None)', spec: 'No elevation', cssVar: '--shadow-none' },
  { title: 'Toggle knob', spec: 'X: 0, Y: 1, Blur: 2, Spread: 0, #23262C / 12%', cssVar: '--shadow-toggle-knob' },
  { title: 'Shadow (XS)', spec: 'X: 0, Y: 4, Blur: 8, Spread: 0, #000 / 10%', cssVar: '--shadow-xs' },
  { title: 'Shadow (SM)', spec: 'X: 0, Y: 6, Blur: 12, Spread: 0, #000 / 10%', cssVar: '--shadow-sm' },
  { title: 'Shadow (MD)', spec: 'X: 0, Y: 8, Blur: 16, Spread: 0, #000 / 10%', cssVar: '--shadow-md' },
  { title: 'Shadow (LG)', spec: 'X: 0, Y: 10, Blur: 20, Spread: 0, #000 / 10%', cssVar: '--shadow-lg' },
  { title: 'Shadow (XL)', spec: 'X: 0, Y: 12, Blur: 24, Spread: 0, #000 / 10%', cssVar: '--shadow-xl' },
]

function ShadowDemoCard({ cssVar }: { cssVar: string }) {
  const v = `var(${cssVar})`
  return (
    <div
      className="min-h-[12rem] w-full min-w-0 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]"
      style={{ boxShadow: v }}
    />
  )
}

export function DropShadowsLab() {
  return (
    <ComponentLabPage
      qa={dropShadowsLabQa}
      title="Shadows"
      description="Figma Shadows collection (toggle knob and XS…XL). Each level is a single-layer box-shadow composed from shadow/{level}/{x,y,blur,spread,color} in color-tokens.css. The same values apply in light and dark."
      examples={
        <div className="space-y-8">
          {SHADOW_ROWS.map((row) => (
            <div
              key={row.cssVar}
              className={cn(
                'flex flex-col border-b border-[var(--color-border)] pb-8 last:border-0 last:pb-0 lg:flex-row lg:items-stretch lg:gap-8',
                labExampleSectionClass,
              )}
            >
              <div className="w-full shrink-0 space-y-2.5 lg:max-w-[20rem]">
                <h4 className="m-0 text-xl font-bold tracking-tight text-[var(--color-text-primary)]">{row.title}</h4>
                <p className="m-0 text-xs leading-snug text-[var(--color-text-muted)]">{row.spec}</p>
                <code className="block break-all text-[11px] text-[var(--color-text-muted)]">{row.cssVar}</code>
              </div>
              <div className="min-w-0 flex-1">
                <ShadowDemoCard cssVar={row.cssVar} />
              </div>
            </div>
          ))}
        </div>
      }
      code={dropShadowsLabCode}
      usage={dropShadowsLabUsage}
      variables={
        <ul className="m-0 list-disc space-y-2 pl-5 leading-relaxed text-[var(--color-text-muted)]">
          <li>
            <code className="text-[var(--color-text-primary)]">--shadow-toggle-knob</code> and{' '}
            <code className="text-[var(--color-text-primary)]">--shadow-xs</code> through{' '}
            <code className="text-[var(--color-text-primary)]">--shadow-xl</code> are generated from{' '}
            <code className="text-[var(--color-text-primary)]">tokens/figma/Shadows/Default.tokens.json</code>.{' '}
            <code className="text-[var(--color-text-primary)]">--shadow-none</code> stays a local none value.
          </li>
          <li>
            Lab shell <code className="text-[var(--color-text-primary)]">--lab-shadow-sm</code> is separate (lighter chrome); prefer Figma <code className="text-[var(--color-text-primary)]">--shadow-*</code> tokens for product elevation.
          </li>
        </ul>
      }
    />
  )
}
