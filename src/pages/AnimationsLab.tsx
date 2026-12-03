import { useState, type ReactNode } from 'react'
import { Button } from '../components/atoms/Button'
import { ProgressIndicator } from '../components/atoms/ProgressIndicator/ProgressIndicator'
import { Toggle } from '../components/atoms/Toggle/Toggle'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '../components/atoms/Tooltip/Tooltip'
import { Accordion } from '../components/molecules/Accordion/Accordion'
import { InlineMessage } from '../components/molecules/InlineMessage/InlineMessage'
import { LandingPageCard } from '../components/organisms/Cards/LandingPageCard'
import { InlineDrawer } from '../components/organisms/InlineDrawer/InlineDrawer'
import { Sidebar, type SidebarGroup } from '../components/organisms/Sidebar/Sidebar'
import { ACE_ANIMATIONS, ACE_MOTION_EASE_STANDARD } from '../lib/aceAnimations'
import { labUsageSectionClass } from '../lib/labExampleSection'
import { ComponentLabCode, ComponentLabPage } from './ComponentLabPage'

import { animationsLabQa } from './labTabDocs'

function AnimationCatalogTable() {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-sm)] border border-solid border-[var(--screening-border-strong)]">
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-solid border-[var(--screening-border-strong)] bg-[var(--screening-surface-muted)]">
            <th className="px-4 py-2.5 font-semibold text-[var(--screening-text-primary)]">Name</th>
            <th className="px-4 py-2.5 font-semibold text-[var(--screening-text-primary)]">Component</th>
            <th className="px-4 py-2.5 font-semibold text-[var(--screening-text-primary)]">Properties</th>
            <th className="px-4 py-2.5 font-semibold text-[var(--screening-text-primary)]">Duration</th>
            <th className="px-4 py-2.5 font-semibold text-[var(--screening-text-primary)]">Easing</th>
            <th className="px-4 py-2.5 font-semibold text-[var(--screening-text-primary)]">Tokens</th>
          </tr>
        </thead>
        <tbody>
          {ACE_ANIMATIONS.map((entry) => (
            <tr
              key={entry.id}
              className="border-b border-solid border-[var(--screening-border-strong)] last:border-b-0"
            >
              <td className="px-4 py-3 align-top">
                <span className="font-medium text-[var(--screening-text-primary)]">{entry.name}</span>
                <p className="m-0 mt-1 font-mono text-xs text-[var(--screening-text-muted)]">{entry.id}</p>
                {entry.notes ? (
                  <p className="m-0 mt-1 text-xs text-[var(--screening-text-muted)]">{entry.notes}</p>
                ) : null}
              </td>
              <td className="px-4 py-3 align-top text-[var(--screening-text-muted)]">{entry.component}</td>
              <td className="px-4 py-3 align-top font-mono text-xs text-[var(--screening-text-muted)]">
                {entry.properties}
              </td>
              <td className="px-4 py-3 align-top font-mono text-xs text-[var(--screening-text-muted)]">
                {entry.duration}
              </td>
              <td className="px-4 py-3 align-top font-mono text-xs text-[var(--screening-text-muted)]">
                {entry.easing}
              </td>
              <td className="px-4 py-3 align-top font-mono text-xs text-[var(--screening-text-muted)]">
                {entry.tokens.join(', ')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function DemoChrome({
  children,
  hint,
}: {
  children: ReactNode
  hint?: string
}) {
  return (
    <div className="space-y-3">
      {hint ? <p className="m-0 text-xs text-[var(--screening-text-muted)]">{hint}</p> : null}
      {children}
    </div>
  )
}

function InlineDrawerMotionDemo() {
  const [open, setOpen] = useState(true)

  return (
    <DemoChrome hint="Toggle the drawer to preview width / opacity open-close motion.">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-[var(--radius-sm)] border border-solid border-[var(--screening-border-strong)] bg-[var(--screening-surface)] px-3 py-1.5 text-sm text-[var(--screening-text-primary)] transition-colors duration-[var(--motion-duration-fast)] hover:bg-[var(--screening-surface-hover)]"
        style={{ transitionTimingFunction: 'var(--motion-ease-standard)' }}
      >
        {open ? 'Close drawer' : 'Open drawer'}
      </button>
      <div className="flex h-[22rem] overflow-hidden rounded-[var(--radius-sm)] border border-solid border-[var(--screening-border-strong)]">
        <div className="flex min-w-0 flex-1 items-center justify-center bg-[var(--screening-surface-muted)] p-6 text-sm text-[var(--screening-text-muted)]">
          App viewport
        </div>
        <InlineDrawer
          open={open}
          onClose={() => setOpen(false)}
          title="Inline drawer"
          defaultWidth={280}
          minWidth={220}
          maxWidth={360}
        >
          <p className="m-0 text-sm text-[var(--screening-text-muted)]">
            Panel animates width and opacity when opening or closing.
          </p>
        </InlineDrawer>
      </div>
    </DemoChrome>
  )
}

function ProgressMotionDemo() {
  return (
    <DemoChrome hint="Dot spinner rotates continuously via --progress-spinner-duration.">
      <div className="flex flex-wrap items-start gap-6">
        <ProgressIndicator tone="brand" label="Progress" className="max-w-[16rem]" />
        <ProgressIndicator tone="surface" label="Progress" className="max-w-[16rem]" />
      </div>
    </DemoChrome>
  )
}

function ShadowHoverMotionDemo() {
  return (
    <DemoChrome hint="Hover the card — shadow elevates XS → XL with motion tokens.">
      <LandingPageCard
        variant="description"
        title="Shadow hover"
        description="Hover to preview drop-shadow elevation used on landing / data cards."
        showBadge={false}
        showHeaderActions={false}
        showFooterStats={false}
        elevateOnHover
        className="!w-full max-w-[25rem]"
      />
    </DemoChrome>
  )
}

function ToggleMotionDemo() {
  const [on, setOn] = useState(false)
  const [iconOn, setIconOn] = useState(true)

  return (
    <DemoChrome hint="Toggle to preview thumb slide and track fill motion.">
      <div className="flex flex-wrap items-center gap-8">
        <label className="flex items-center gap-3 text-sm text-[var(--screening-text-primary)]">
          <Toggle size="md" checked={on} onCheckedChange={setOn} aria-label="Standard toggle" />
          Standard
        </label>
        <label className="flex items-center gap-3 text-sm text-[var(--screening-text-primary)]">
          <Toggle
            size="md"
            variant="icon"
            checked={iconOn}
            onCheckedChange={setIconOn}
            aria-label="Icon toggle"
          />
          Icon
        </label>
      </div>
    </DemoChrome>
  )
}

function ButtonHoverMotionDemo() {
  return (
    <DemoChrome hint="Hover and press — color transitions on primary, secondary, and tertiary.">
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="primary">
          Primary
        </Button>
        <Button type="button" variant="secondary">
          Secondary
        </Button>
        <Button type="button" variant="tertiary">
          Tertiary
        </Button>
      </div>
    </DemoChrome>
  )
}

function TooltipMotionDemo() {
  const [open, setOpen] = useState(true)

  return (
    <DemoChrome hint="Toggle open to preview slide / fade / zoom enter and exit.">
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-[var(--radius-sm)] border border-solid border-[var(--screening-border-strong)] bg-[var(--screening-surface)] px-3 py-1.5 text-sm text-[var(--screening-text-primary)] transition-colors duration-[var(--motion-duration-fast)] hover:bg-[var(--screening-surface-hover)]"
          style={{ transitionTimingFunction: 'var(--motion-ease-standard)' }}
        >
          {open ? 'Hide tooltip' : 'Show tooltip'}
        </button>
        <Tooltip open={open} onOpenChange={setOpen}>
          <TooltipTrigger asChild>
            <Button type="button" variant="secondary">
              Anchor
            </Button>
          </TooltipTrigger>
          <TooltipContent side="top">Slide in / slide out</TooltipContent>
        </Tooltip>
      </div>
    </DemoChrome>
  )
}

function SidebarMotionDemo() {
  const [open, setOpen] = useState(true)
  const [groups, setGroups] = useState<SidebarGroup[]>([
    {
      id: 'g1',
      label: 'High Risk',
      expanded: true,
      items: [
        { id: 'i1', label: 'AML Checks', selected: true },
        { id: 'i2', label: 'Sanctions' },
      ],
    },
    { id: 'g2', label: 'FinScan Queries', expanded: false, items: [] },
  ])

  const groupsWithHandlers = groups.map((g) => ({
    ...g,
    onToggle: () =>
      setGroups((prev) => prev.map((x) => (x.id === g.id ? { ...x, expanded: !x.expanded } : x))),
  }))

  return (
    <DemoChrome hint="Open/close the panel and expand groups to preview sidebar motion tokens.">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-[var(--radius-sm)] border border-solid border-[var(--screening-border-strong)] bg-[var(--screening-surface)] px-3 py-1.5 text-sm text-[var(--screening-text-primary)] transition-colors duration-[var(--motion-duration-fast)] hover:bg-[var(--screening-surface-hover)]"
        style={{ transitionTimingFunction: 'var(--motion-ease-standard)' }}
      >
        {open ? 'Close sidebar' : 'Open sidebar'}
      </button>
      <div className="flex h-[min(70vh,36rem)] min-h-[28rem] overflow-hidden rounded-[var(--radius-sm)] border border-solid border-[var(--screening-border-strong)]">
        <Sidebar open={open} variant="groups" addLabel="New Group" groups={groupsWithHandlers} />
        <div className="flex min-w-0 flex-1 items-center justify-center bg-[var(--screening-surface-muted)] p-6 text-sm text-[var(--screening-text-muted)]">
          App viewport
        </div>
      </div>
    </DemoChrome>
  )
}

function AccordionMotionDemo() {
  return (
    <DemoChrome>
      <Accordion title="Accordion expand" defaultOpen={false}>
        <p className="m-0 text-sm text-[var(--screening-text-muted)]">
          Body uses <code className="text-[var(--screening-text-primary)]">grid-template-rows</code> with{' '}
          <code className="text-[var(--screening-text-primary)]">--accordion-duration</code> and{' '}
          <code className="text-[var(--screening-text-primary)]">--accordion-ease</code>.
        </p>
      </Accordion>
    </DemoChrome>
  )
}

export function AnimationsLab() {
  return (
    <ComponentLabPage
      qa={animationsLabQa}
      banner={<InlineMessage tone="warning">Work in Progress</InlineMessage>}
      title="Motion"
      description="Central registry of ACE motion: easing curves, durations, and per-component transitions. Update src/lib/aceAnimations.ts whenever you add motion to a component."
      examples={
        <div className="space-y-10">
          <section className="space-y-3">
            <h3 className="m-0 text-base font-semibold text-[var(--screening-text-primary)]">Examples</h3>
            <div className="space-y-10">
              <section className="space-y-3">
                <h4 className="m-0 text-sm font-semibold text-[var(--screening-text-primary)]">
                  Inline Drawer
                </h4>
                <InlineDrawerMotionDemo />
              </section>
              <section className="space-y-3">
                <h4 className="m-0 text-sm font-semibold text-[var(--screening-text-primary)]">
                  Progress Indicators
                </h4>
                <ProgressMotionDemo />
              </section>
              <section className="space-y-3">
                <h4 className="m-0 text-sm font-semibold text-[var(--screening-text-primary)]">
                  Shadow Hover
                </h4>
                <ShadowHoverMotionDemo />
              </section>
              <section className="space-y-3">
                <h4 className="m-0 text-sm font-semibold text-[var(--screening-text-primary)]">Toggles</h4>
                <ToggleMotionDemo />
              </section>
              <section className="space-y-3">
                <h4 className="m-0 text-sm font-semibold text-[var(--screening-text-primary)]">
                  Button hovers
                </h4>
                <ButtonHoverMotionDemo />
              </section>
              <section className="space-y-3">
                <h4 className="m-0 text-sm font-semibold text-[var(--screening-text-primary)]">
                  Tooltip slide in / out
                </h4>
                <TooltipMotionDemo />
              </section>
              <section className="space-y-3">
                <h4 className="m-0 text-sm font-semibold text-[var(--screening-text-primary)]">Sidebar</h4>
                <SidebarMotionDemo />
              </section>
              <section className="space-y-3">
                <h4 className="m-0 text-sm font-semibold text-[var(--screening-text-primary)]">
                  Accordion
                </h4>
                <AccordionMotionDemo />
              </section>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="m-0 text-base font-semibold text-[var(--screening-text-primary)]">Motion tokens</h3>
            <ul className="m-0 list-disc space-y-1 pl-5 text-sm text-[var(--screening-text-muted)]">
              <li>
                Standard ease:{' '}
                <code className="text-[var(--screening-text-primary)]">--motion-ease-standard</code> (
                {ACE_MOTION_EASE_STANDARD})
              </li>
              <li>
                Durations:{' '}
                <code className="text-[var(--screening-text-primary)]">--motion-duration-fast</code> (150ms),{' '}
                <code className="text-[var(--screening-text-primary)]">--motion-duration-medium</code> (300ms),{' '}
                <code className="text-[var(--screening-text-primary)]">--motion-duration-slow</code> (420ms)
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h3 className="m-0 text-base font-semibold text-[var(--screening-text-primary)]">Catalog</h3>
            <AnimationCatalogTable />
          </section>
        </div>
      }
      code={
        <>
          <p className="m-0 text-[var(--screening-text-muted)]">
            Register new animations in the catalog, then reference tokens in component styles.
          </p>
          <ComponentLabCode>{`// src/lib/aceAnimations.ts
export const ACE_ANIMATIONS = [
  {
    id: 'my-component-hover',
    name: 'Row hover',
    component: 'MyComponent',
    properties: 'background-color',
    duration: 'var(--motion-duration-fast)',
    easing: 'var(--motion-ease-standard)',
    tokens: ['--motion-duration-fast', '--motion-ease-standard'],
  },
  // ...
]

// Component (Tailwind + tokens)
className={cn(
  'transition-colors duration-[var(--motion-duration-fast)]',
  '[transition-timing-function:var(--motion-ease-standard)]',
  'motion-reduce:transition-none',
)}`}</ComponentLabCode>
        </>
      }
      usage={
        <>
          <section className={labUsageSectionClass}>
            <h4 className="m-0 text-sm font-semibold text-[var(--screening-text-primary)]">Workflow for developers</h4>
            <ol className="m-0 list-decimal space-y-1 pl-5 text-[var(--screening-text-muted)]">
              <li>Prefer existing motion tokens in variables.css before introducing new durations or curves.</li>
              <li>
                When adding or changing animation on any component, append an entry to{' '}
                <code className="text-[var(--screening-text-primary)]">ACE_ANIMATIONS</code> in{' '}
                <code className="text-[var(--screening-text-primary)]">src/lib/aceAnimations.ts</code>.
              </li>
              <li>Add or update a live demo on this page so design and engineering can evaluate the motion together.</li>
              <li>Respect <code className="text-[var(--screening-text-primary)]">prefers-reduced-motion</code> via motion-reduce utilities.</li>
            </ol>
          </section>
          <section className={labUsageSectionClass}>
            <h4 className="m-0 text-sm font-semibold text-[var(--screening-text-primary)]">Expand / collapse pattern</h4>
            <p className="m-0 text-[var(--screening-text-muted)]">
              Use a grid wrapper with <code className="text-[var(--screening-text-primary)]">grid-rows-[0fr]</code> →{' '}
              <code className="text-[var(--screening-text-primary)]">grid-rows-[1fr]</code> and an inner{' '}
              <code className="text-[var(--screening-text-primary)]">min-h-0 overflow-hidden</code> child. Sidebar
              groups, Accordion, and LabLayout nav sections all follow this pattern.
            </p>
          </section>
        </>
      }
    />
  )
}
