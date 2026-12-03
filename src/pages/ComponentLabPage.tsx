import { useEffect, useId, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { AvailabilityTag } from '../components/atoms/AvailabilityTag/AvailabilityTag'
import { Tabs, tabButtonId } from '../components/atoms/Tabs/Tabs'
import { getLabAvailability } from '../lib/labAvailability'
import { cn } from '../lib/cn'
import {
  EMPTY_IMPLEMENTATION_RULES,
  EMPTY_QA_CHECKLIST,
  LabImplementationRulesDoc,
  splitImplementationRulesMarkdown,
} from './LabImplementationRules'
import { LabTokensInUse } from '../components/lab/LabTokensInUse'
import { getLabComponentTokens } from './labComponentTokens'
import { labUsageSections } from './labContent'

export type ComponentLabTab = 'examples' | 'code' | 'usage' | 'qa' | 'changelog'

const p1 =
  '[font:var(--type-body-regular)] [letter-spacing:var(--type-body-regular-tracking)]'

const panel = cn('lab-panel p-6')

const examplesToolbarPanel = cn('lab-panel w-full min-w-0 p-4 sm:p-5')

const examplesCanvasPanel = cn('lab-panel w-full min-w-0 p-6')

const codeBlockClass = cn(
  'overflow-x-auto rounded-[var(--radius-md)] border border-solid border-[var(--screening-border-soft)]',
  'bg-[var(--screening-surface-muted)] p-4 text-xs leading-relaxed text-[var(--screening-text-primary)]',
)

export type ComponentLabPageProps = {
  title: string
  /** Optional notice rendered above the title, using a design-system component as-is. */
  banner?: ReactNode
  description?: ReactNode
  examples?: ReactNode
  /** When false, examples render without the outer canvas panel (e.g. nested section containers). Default true. */
  examplesCanvas?: boolean
  examplesToolbar?: ReactNode
  code?: ReactNode
  usage?: ReactNode
  /**
   * Explicit QA tab content (preferred for variant-aware checklists).
   * When omitted, falls back to the `## N. QA checklist` section in
   * `implementationRulesMarkdown`, then to the empty-state message.
   */
  qa?: ReactNode
  /**
   * Business rules markdown. Merged into the Usage tab (without QA checklist).
   * The QA checklist section becomes the QA tab content when `qa` is not set.
   */
  implementationRulesMarkdown?: string
  /** @deprecated Use `examples` */
  preview?: ReactNode
  /** @deprecated Use `examplesToolbar` */
  previewToolbar?: ReactNode
  /** @deprecated Fold into `usage` */
  variables?: ReactNode
  /** Optional Changelog tab - component evolution history. */
  changelog?: ReactNode
}

export function ComponentLabCode({ children }: { children: string }) {
  return <pre className={codeBlockClass}>{children}</pre>
}

export function ComponentLabPage({
  title,
  banner,
  description,
  examples,
  examplesCanvas = true,
  examplesToolbar,
  code,
  usage,
  qa,
  implementationRulesMarkdown,
  preview,
  previewToolbar,
  variables,
  changelog,
}: ComponentLabPageProps) {
  const { pathname } = useLocation()
  const availability = getLabAvailability(pathname)
  const tabListId = useId()
  const examplesPanelId = `${tabListId}-examples-panel`
  const codePanelId = `${tabListId}-code-panel`
  const usagePanelId = `${tabListId}-usage-panel`
  const qaPanelId = `${tabListId}-qa-panel`
  const changelogPanelId = `${tabListId}-changelog-panel`

  const examplesContent = examples ?? preview
  const toolbarContent = examplesToolbar ?? previewToolbar

  const catalogTokenGroups = useMemo(() => getLabComponentTokens(pathname), [pathname])

  /** Catalog is the source of truth for token names; skip legacy Variables when present. */
  const legacyUsageContent = usage
    ? labUsageSections(usage, catalogTokenGroups ? undefined : variables)
    : catalogTokenGroups
      ? null
      : variables
        ? labUsageSections(null, variables)
        : null

  const { usageMarkdown, qaMarkdown } = useMemo(
    () =>
      implementationRulesMarkdown
        ? splitImplementationRulesMarkdown(implementationRulesMarkdown)
        : { usageMarkdown: '', qaMarkdown: null },
    [implementationRulesMarkdown],
  )

  const hasExamples = examplesContent != null || toolbarContent != null
  const hasCode = code != null
  const hasChangelog = changelog != null
  const hasUsage =
    legacyUsageContent != null || Boolean(implementationRulesMarkdown) || Boolean(catalogTokenGroups)
  const hasQa = qa != null || Boolean(qaMarkdown)

  const usageTabContent = (
    <>
      {legacyUsageContent}
      {implementationRulesMarkdown ? (
        <>
          {legacyUsageContent ? (
            <hr className="my-8 border-0 border-t border-solid border-[var(--screening-border-soft)]" />
          ) : null}
          <LabImplementationRulesDoc markdown={usageMarkdown} />
        </>
      ) : legacyUsageContent == null && !catalogTokenGroups ? (
        EMPTY_IMPLEMENTATION_RULES
      ) : null}
      {catalogTokenGroups ? <LabTokensInUse groups={catalogTokenGroups} /> : null}
    </>
  )

  const qaTabContent =
    qa != null ? (
      qa
    ) : qaMarkdown ? (
      <LabImplementationRulesDoc markdown={qaMarkdown} showDocumentTitle={false} />
    ) : (
      EMPTY_QA_CHECKLIST
    )

  const tabItems = useMemo(() => {
    const items: { id: ComponentLabTab; label: string }[] = []
    if (hasExamples) items.push({ id: 'examples', label: 'Examples' })
    if (hasCode) items.push({ id: 'code', label: 'Code' })
    if (hasUsage) items.push({ id: 'usage', label: 'Usage' })
    if (hasQa) items.push({ id: 'qa', label: 'QA' })
    if (hasChangelog) items.push({ id: 'changelog', label: 'Changelog' })
    return items
  }, [hasExamples, hasCode, hasUsage, hasQa, hasChangelog])

  const examplesOnly = tabItems.length === 1 && tabItems[0]?.id === 'examples'

  const [tab, setTab] = useState<ComponentLabTab>(tabItems[0]?.id ?? 'examples')

  useEffect(() => {
    if (!tabItems.some((t) => t.id === tab)) {
      setTab(tabItems[0]?.id ?? 'examples')
    }
  }, [tab, tabItems])

  return (
    <div className="w-full max-w-none space-y-6">
      {banner}
      <div className={panel}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h2
              className={cn(
                'm-0',
                '[font:var(--type-subheading-bold)] [letter-spacing:var(--type-subheading-bold-tracking)]',
                'text-[var(--screening-text-primary)]',
              )}
            >
              {title}
            </h2>
            {description ? (
              <div className={cn('mt-[var(--section-label-gap)]', p1, 'text-[var(--screening-text-muted)]')}>
                {typeof description === 'string' ? <p className="m-0">{description}</p> : description}
              </div>
            ) : null}
          </div>
          {availability ? (
            <AvailabilityTag status={availability} className="mt-0.5 shrink-0" />
          ) : null}
        </div>
      </div>

      {examplesOnly ? (
        <div>
          {toolbarContent != null ? (
            <div className="mb-3 flex flex-col gap-2">
              <div className={examplesToolbarPanel}>{toolbarContent}</div>
            </div>
          ) : null}
          {examplesContent != null ? (
            examplesCanvas ? (
              <div className={examplesCanvasPanel}>{examplesContent}</div>
            ) : (
              <div className="w-full min-w-0">{examplesContent}</div>
            )
          ) : null}
        </div>
      ) : tabItems.length > 0 ? (
        <div>
          <Tabs
            idPrefix={tabListId}
            items={tabItems}
            value={tab}
            onValueChange={(id) => setTab(id as ComponentLabTab)}
            aria-label={`${title} documentation`}
          />

          {hasExamples && tab === 'examples' ? (
            <section
              id={examplesPanelId}
              role="tabpanel"
              aria-labelledby={tabButtonId(tabListId, 'examples')}
              className="pt-6"
            >
              {toolbarContent != null ? (
                <div className="mb-3 flex flex-col gap-2">
                  <div className={examplesToolbarPanel}>{toolbarContent}</div>
                </div>
              ) : null}
              {examplesContent != null ? (
                examplesCanvas ? (
                  <div className={examplesCanvasPanel}>{examplesContent}</div>
                ) : (
                  <div className="w-full min-w-0">{examplesContent}</div>
                )
              ) : null}
            </section>
          ) : null}

          {hasCode && tab === 'code' ? (
            <section
              id={codePanelId}
              role="tabpanel"
              aria-labelledby={tabButtonId(tabListId, 'code')}
              className="pt-6"
            >
              <div className={cn(panel, 'space-y-4', p1)}>{code}</div>
            </section>
          ) : null}

          {hasUsage && tab === 'usage' ? (
            <section
              id={usagePanelId}
              role="tabpanel"
              aria-labelledby={tabButtonId(tabListId, 'usage')}
              className="pt-6"
            >
              <div className={cn(panel, 'space-y-4', p1, 'text-[var(--screening-text-primary)]')}>
                {usageTabContent}
              </div>
            </section>
          ) : null}

          {hasQa && tab === 'qa' ? (
            <section
              id={qaPanelId}
              role="tabpanel"
              aria-labelledby={tabButtonId(tabListId, 'qa')}
              className="pt-6"
            >
              <div className={cn(panel, 'space-y-4', p1, 'text-[var(--screening-text-primary)]')}>
                {qaTabContent}
              </div>
            </section>
          ) : null}

          {hasChangelog && tab === 'changelog' ? (
            <section
              id={changelogPanelId}
              role="tabpanel"
              aria-labelledby={tabButtonId(tabListId, 'changelog')}
              className="pt-6"
            >
              <div className={cn(panel, 'space-y-4', p1, 'text-[var(--screening-text-primary)]')}>
                {changelog}
              </div>
            </section>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
