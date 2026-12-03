import { useMemo, useState } from 'react'
import { Toggle } from '../components/atoms/Toggle/Toggle'
import { aceToggleLabelClass } from '../components/atoms/Toggle/toggleFieldStyles'
import { LandingPageCard, LANDING_PAGE_CARD_ICONS } from '../components/organisms/Cards'
import { LabControlField, LabTextInput } from '../lib/labControls'
import { ComponentLabPage } from './ComponentLabPage'

import { cardsLabQa, cardsLabCode, cardsLabUsage } from './labTabDocs'

const DEFAULT_DESCRIPTION =
  '[Description option for this card which can provide some contextual information to users about what this is.]'

function CardsChangelog() {
  return (
    <div className="space-y-8">
      <article className="space-y-3">
        <header className="space-y-1">
          <h3 className="m-0 text-base font-semibold text-[var(--color-text-primary)]">25 August 2026</h3>
          <p className="m-0 text-sm text-[var(--color-text-muted)]">
            Header chrome: no divider under title; optional header badge via{' '}
            <code className="text-[var(--color-text-primary)]">showBadge</code>.
          </p>
        </header>
        <ul className="m-0 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text-muted)]">
          <li>Removed the 1px stroke under the landing page card header.</li>
          <li>
            Added <code className="text-[var(--color-text-primary)]">showBadge</code> (lab: Header badge) to hide the
            description-variant Badge without clearing <code className="text-[var(--color-text-primary)]">tag</code>
            .
          </li>
        </ul>
      </article>

      <article className="space-y-3">
        <header className="space-y-1">
          <h3 className="m-0 text-base font-semibold text-[var(--color-text-primary)]">25 August 2026</h3>
          <p className="m-0 text-sm text-[var(--color-text-muted)]">
            Cards lab shows Landing Page cards only; Data Card demo hidden from the DS reference page.
          </p>
        </header>
        <ul className="m-0 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text-muted)]">
          <li>
            Removed the expandable Data Card section from the Cards lab (examples, controls, usage, and code samples).{' '}
            <code className="text-[var(--color-text-primary)]">DataCard</code> remains in the package for product
            use.
          </li>
        </ul>
      </article>

      <article className="space-y-3">
        <header className="space-y-1">
          <h3 className="m-0 text-base font-semibold text-[var(--color-text-primary)]">25 August 2026</h3>
          <p className="m-0 text-sm text-[var(--color-text-muted)]">
            Sync with ACE Design System v.3 Figma Landing Page Cards (
            <code className="text-[var(--color-text-primary)]">4130:1977</code> / component set{' '}
            <code className="text-[var(--color-text-primary)]">4212:1424-1427</code>) and semantic color/typography
            tokens.
          </p>
        </header>
        <ul className="m-0 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text-muted)]">
          <li>
            Rewired landing page card surface, border, text, icon, link, and divider aliases to semantic{' '}
            <code className="text-[var(--color-text-primary)]">--color-*</code> tokens (
            <code className="text-[var(--color-text-primary)]">surface/primary</code>,{' '}
            <code className="text-[var(--color-text-primary)]">border/default</code>,{' '}
            <code className="text-[var(--color-text-primary)]">text/primary</code>,{' '}
            <code className="text-[var(--color-text-primary)]">icon/primary</code>,{' '}
            <code className="text-[var(--color-text-primary)]">action/primary</code>).
          </li>
          <li>
            Footer no longer uses the soft purple strip - Status row is{' '}
            <code className="text-[var(--color-text-primary)]">color/surface/primary</code> like the card body
            (Figma Status frame).
          </li>
          <li>
            Description tag switched from solid purple/white pill to{' '}
            <code className="text-[var(--color-text-primary)]">Badge</code> purple pill (
            <code className="text-[var(--color-text-primary)]">color/badges-and-inline-messages/purple-fill</code> /{' '}
            <code className="text-[var(--color-text-primary)]">purple-border</code>).
          </li>
          <li>
            Default → Hover shadow now uses ACE Drop Shadow XS → XL (
            <code className="text-[var(--color-text-primary)]">--shadow-xs</code> /{' '}
            <code className="text-[var(--color-text-primary)]">--shadow-xl</code>) instead of a hardcoded
            12px blur.
          </li>
          <li>
            Compact header action hit targets; third stats icon uses the Figma people glyph asset.
          </li>
          <li>Added this Changelog tab; Usage tab guidance pairs with the auto-injected token catalog.</li>
        </ul>
      </article>
    </div>
  )
}

function VisibilityToggle({
  label,
  checked,
  onCheckedChange,
}: {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}) {
  return (
    <LabControlField label={label} className="shrink-0">
      <div className="flex min-h-9 items-center gap-2">
        <Toggle size="sm" checked={checked} onCheckedChange={onCheckedChange} aria-label={label} />
        <span className={aceToggleLabelClass}>{checked ? 'On' : 'Off'}</span>
      </div>
    </LabControlField>
  )
}

export function CardsLab() {
  const [title, setTitle] = useState('[Enter Card Title]')
  const [bodyText, setBodyText] = useState(DEFAULT_DESCRIPTION)
  const [statLabel, setStatLabel] = useState('Data Point')
  const [showBadge, setShowBadge] = useState(true)
  const [showHeaderActions, setShowHeaderActions] = useState(true)
  const [showFooterStats, setShowFooterStats] = useState(true)
  const [showFooterLink, setShowFooterLink] = useState(true)
  const [lastAction, setLastAction] = useState<string | null>(null)

  const statItems = useMemo(
    () => [
      {
        id: 'users',
        label: statLabel,
        iconSrc: LANDING_PAGE_CARD_ICONS.statUsers,
        iconClassName: 'h-[1.125rem] w-5',
      },
      {
        id: 'folder',
        label: statLabel,
        iconSrc: LANDING_PAGE_CARD_ICONS.statFolder,
        iconClassName: 'h-4 w-5',
      },
      {
        id: 'people',
        label: statLabel,
        iconSrc: LANDING_PAGE_CARD_ICONS.statWorkflow,
        iconClassName: 'h-3 w-6',
      },
    ],
    [statLabel],
  )

  const cardProps = {
    title,
    tag: 'Purple',
    showBadge,
    showHeaderActions,
    showFooterStats,
    showFooterLink,
    onHeaderActionClick: (id: string) => setLastAction(id),
    onFooterLinkClick: () => setLastAction('footer-link'),
  }

  const toolbar = (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-start gap-x-5 gap-y-4">
        <LabTextInput label="Card title" value={title} onChange={setTitle} className="max-w-md" />
        <LabTextInput label="Description body" value={bodyText} onChange={setBodyText} className="max-w-md" />
        <LabTextInput label="Stat label" value={statLabel} onChange={setStatLabel} className="max-w-md" />
        <VisibilityToggle label="Header badge" checked={showBadge} onCheckedChange={setShowBadge} />
        <VisibilityToggle
          label="Header icons"
          checked={showHeaderActions}
          onCheckedChange={setShowHeaderActions}
        />
        <VisibilityToggle
          label="Footer data"
          checked={showFooterStats}
          onCheckedChange={setShowFooterStats}
        />
        <VisibilityToggle label="Footer link" checked={showFooterLink} onCheckedChange={setShowFooterLink} />
      </div>

      <div className="flex flex-col gap-4 border-t border-solid border-[var(--screening-border-soft)] pt-6">
        {lastAction ? (
          <p className="m-0 text-xs text-[var(--color-text-muted)]">
            Last action: <strong className="text-[var(--color-text-primary)]">{lastAction}</strong>
          </p>
        ) : null}
        <div className="flex flex-wrap gap-8">
          <LandingPageCard variant="stats" statItems={statItems} {...cardProps} />
          <LandingPageCard variant="description" description={bodyText} {...cardProps} />
        </div>
      </div>
    </div>
  )

  return (
    <ComponentLabPage
      qa={cardsLabQa}
      title="Cards"
      description="Landing page navigation cards (stats and description) - semantic tokens, Badge, and ACE drop shadows. Figma 4130:1977."
      examplesCanvas={false}
      examplesToolbar={toolbar}
      code={cardsLabCode}
      usage={cardsLabUsage}
      variables={
        <ul className="m-0 list-disc space-y-3 pl-5 leading-relaxed text-[var(--color-text-muted)]">
          <li>
            Landing aliases: <code className="text-[var(--color-text-primary)]">--landing-page-card-*</code> →{' '}
            <code className="text-[var(--color-text-primary)]">--color-surface-primary</code>,{' '}
            <code className="text-[var(--color-text-primary)]">--color-border-default</code>,{' '}
            <code className="text-[var(--color-text-primary)]">--color-text-primary</code>,{' '}
            <code className="text-[var(--color-text-primary)]">--color-icon-primary</code>,{' '}
            <code className="text-[var(--color-text-primary)]">--color-action-primary</code>; shadows{' '}
            <code className="text-[var(--color-text-primary)]">--shadow-xs</code> /{' '}
            <code className="text-[var(--color-text-primary)]">--shadow-xl</code>.
          </li>
          <li>
            Badge: <code className="text-[var(--color-text-primary)]">--badge-purple-*</code> (Figma{' '}
            <code className="text-[var(--color-text-primary)]">color/badges-and-inline-messages/purple-*</code>).
          </li>
        </ul>
      }
      changelog={<CardsChangelog />}
    />
  )
}
