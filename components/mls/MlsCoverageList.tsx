'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

export type CoverageMls = {
  slug: string
  name: string
  acronym: string
  /** State / region codes, e.g. ["TX"]. */
  states: string[]
}

export type CoverageState = {
  code: string
  name: string
  /** False for territories and countries outside the U.S. states + DC. */
  isState: boolean
  count: number
}

/** Cards shown before "Show more" when browsing every MLS at once. */
const PAGE = 30

/**
 * MLS directory for the /mls-integrations hub: one search box, a state filter (sidebar on desktop,
 * a select on phones), and a grid of cards that link to each MLS page. Layout follows the integration
 * directories of Customer.io, Vanta and Canny (search on top, category list left, cards right).
 *
 * Every card is in the HTML even when collapsed behind "Show more", so each MLS page keeps a crawlable
 * link from the hub. State pages are retired (301 to the hub), so states filter in place instead of linking.
 */
export default function MlsCoverageList({
  items,
  states,
  children,
}: {
  items: CoverageMls[]
  states: CoverageState[]
  /** Optional last card, e.g. "Don't see your MLS?". */
  children?: React.ReactNode
}) {
  const [query, setQuery] = useState('')
  const [stateCode, setStateCode] = useState('')
  const [limit, setLimit] = useState(PAGE)

  const stateName = useMemo(() => new Map(states.map((s) => [s.code, s.name])), [states])
  const q = query.trim().toLowerCase()

  const matches = useMemo(
    () =>
      items.filter((m) => {
        if (stateCode && !m.states.includes(stateCode)) return false
        if (!q) return true
        return (
          m.name.toLowerCase().includes(q) ||
          m.acronym.toLowerCase().includes(q) ||
          m.states.some((c) => (stateName.get(c) ?? '').toLowerCase().includes(q))
        )
      }),
    [items, q, stateCode, stateName],
  )
  const matchSet = useMemo(() => new Set(matches.map((m) => m.slug)), [matches])

  // Paginate only the unfiltered view; a state or a search shows everything it matches.
  const filtered = Boolean(q || stateCode)
  const shown = filtered ? matches.length : Math.min(limit, matches.length)
  const shownSet = useMemo(() => new Set(matches.slice(0, shown).map((m) => m.slug)), [matches, shown])

  const pickState = (code: string) => {
    setStateCode(code)
    setLimit(PAGE)
  }
  const reset = () => {
    setQuery('')
    pickState('')
  }

  const usStates = states.filter((s) => s.isState)
  const others = states.filter((s) => !s.isState)
  const heading = stateCode ? `${stateName.get(stateCode)} MLSs` : 'All MLSs'

  return (
    <div>
      {/* Search + phone-size state select */}
      <div className="grid gap-3 lg:grid-cols-1">
        <label htmlFor="mls-search" className="sr-only">
          Search MLSs
        </label>
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-400)]"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden
          >
            <circle cx="9" cy="9" r="6" />
            <path d="m14 14 4 4" strokeLinecap="round" />
          </svg>
          <input
            id="mls-search"
            type="search"
            inputMode="search"
            autoComplete="off"
            placeholder={`Search ${items.length} MLSs by name, acronym, or state`}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setLimit(PAGE)
            }}
            className="gg-body w-full rounded-full border border-[var(--color-ink-200)] bg-white py-4 pl-12 pr-6 !text-[var(--color-off-black)] shadow-[0_1px_0_rgba(15,15,15,0.04)] placeholder:text-[var(--color-ink-400)] focus:border-[var(--color-off-black)]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-off-black)]/15"
          />
        </div>
        <div className="lg:hidden">
          <label htmlFor="mls-state" className="sr-only">
            Filter by state
          </label>
          <select
            id="mls-state"
            value={stateCode}
            onChange={(e) => pickState(e.target.value)}
            className="gg-body w-full appearance-none rounded-full border border-[var(--color-ink-200)] bg-white bg-[length:0.7rem] bg-[right_1.4rem_center] bg-no-repeat px-6 py-3.5 !text-[var(--color-off-black)] focus:border-[var(--color-off-black)]/40 focus:outline-none"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%23555' stroke-width='1.5'%3E%3Cpath d='m1 1.5 5 5 5-5'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">All states ({items.length})</option>
            <optgroup label="States">
              {usStates.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.count})
                </option>
              ))}
            </optgroup>
            {others.length > 0 && (
              <optgroup label="Territories & international">
                {others.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name} ({s.count})
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
        {/* Desktop state list */}
        <nav aria-label="Filter MLSs by state" className="hidden lg:block">
          <div className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto overscroll-contain pr-2">
            <StateButton label="All states" count={items.length} active={stateCode === ''} onClick={() => pickState('')} />
            <p className="gg-eyebrow mb-1.5 mt-5 px-3">States</p>
            {usStates.map((s) => (
              <StateButton key={s.code} label={s.name} count={s.count} active={stateCode === s.code} onClick={() => pickState(s.code)} />
            ))}
            {others.length > 0 && (
              <>
                <p className="gg-eyebrow mb-1.5 mt-5 px-3">Territories &amp; international</p>
                {others.map((s) => (
                  <StateButton key={s.code} label={s.name} count={s.count} active={stateCode === s.code} onClick={() => pickState(s.code)} />
                ))}
              </>
            )}
          </div>
        </nav>

        {/* Results */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1" aria-live="polite">
            <h3 className="gg-display text-2xl font-light md:text-[1.75rem]">{heading}</h3>
            <p className="gg-body !text-sm !text-[var(--gg-text-muted)]">
              {matches.length} {matches.length === 1 ? 'MLS' : 'MLSs'}
              {q ? ` matching “${query.trim()}”` : ''}
              {filtered && (
                <>
                  {' · '}
                  <button type="button" onClick={reset} className="underline underline-offset-4 hover:text-[var(--color-off-black)]">
                    Clear
                  </button>
                </>
              )}
            </p>
          </div>

          {matches.length === 0 && (
            <p className="gg-body mt-6">
              No MLS on the list matches that. Try the acronym or the state name, or clear the filter.
            </p>
          )}

          <ul className="mt-5 grid list-none gap-3 p-0 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((m) => (
              <li key={m.slug} className={shownSet.has(m.slug) ? '' : 'hidden'} aria-hidden={!matchSet.has(m.slug) || undefined}>
                <Link
                  href={`/mls-integrations/${m.slug}`}
                  prefetch={false}
                  className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-[var(--color-ink-200)] bg-white px-5 py-4 shadow-[0_1px_0_rgba(15,15,15,0.04)] transition-all hover:-translate-y-0.5 hover:border-[var(--color-off-black)]/25 hover:shadow-[0_12px_32px_-16px_rgba(15,15,15,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-off-black)]/25 motion-reduce:hover:translate-y-0"
                >
                  <span className="min-w-0">
                    <span className="gg-body block !text-[15px] !leading-snug !text-[var(--color-off-black)]">{m.name}</span>
                    <span className="gg-body mt-1 block !text-xs !text-[var(--gg-text-muted)]">
                      {m.states.map((c) => stateName.get(c) ?? c).join(', ')}
                    </span>
                  </span>
                  <span className="shrink-0 text-[var(--color-ink-400)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--color-off-black)]" aria-hidden>
                    →
                  </span>
                </Link>
              </li>
            ))}
            {children ? <li className="sm:col-span-2 xl:col-span-3">{children}</li> : null}
          </ul>

          {!filtered && shown < matches.length && (
            <div className="mt-8 flex flex-col items-center gap-3">
              <p className="gg-body !text-sm !text-[var(--gg-text-muted)]">
                Showing {shown} of {matches.length}
              </p>
              <button
                type="button"
                onClick={() => setLimit((n) => n + PAGE * 2)}
                className="gg-eyebrow gg-eyebrow--strong inline-flex min-h-[48px] items-center rounded-full border border-[var(--color-ink-200)] bg-white px-8 transition-colors hover:border-[var(--color-off-black)]/40"
              >
                Show more MLSs
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function StateButton({ label, count, active, onClick }: { label: string; count: number; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`gg-body flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left !text-[15px] transition-colors ${
        active
          ? 'bg-[var(--color-off-black)] !text-white'
          : '!text-[var(--color-off-black)] hover:bg-[var(--color-off-black)]/[0.05]'
      }`}
    >
      <span className={active ? '!text-white' : ''}>{label}</span>
      <span className={`text-xs tabular-nums ${active ? '!text-white/70' : 'text-[var(--gg-text-muted)]'}`}>{count}</span>
    </button>
  )
}
