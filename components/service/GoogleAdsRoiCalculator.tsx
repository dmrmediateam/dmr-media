'use client'

import { useId, useState, type ReactNode } from 'react'
import { SeoReveal } from '@/app/seo-optimization/SeoReveal'

/**
 * Google Ads ROI calculator (/google-ads-management#roi), kept as simple as the
 * AgentFire example: four inputs, six results, everything else under "Advanced".
 * Same lead-value math as the DMR client dashboard
 * (sale price × commission × your split × lead-to-closing rate).
 * Defaults are DMR's client averages: $38 per lead at a $500k sale price (cost per
 * lead follows the sale price until the visitor types their own) and a 2.1%
 * lead-to-closing rate. Ad spend only; the management fee is not included.
 * DMR corners: cards 16px, inputs 12px, buttons pill.
 */

const BASE_PRICE = 500000
const BASE_CPL = 38

const DEFAULTS = {
  price: 500000,
  spend: 1500,
  closeRate: 2.1,
  commission: 3,
  split: 80,
  closingCosts: 0,
}

const autoCostPerLead = (price: number) => Math.round((BASE_CPL * price) / BASE_PRICE)
const usd = (n: number) => `${n < 0 ? '−' : ''}$${Math.round(Math.abs(n)).toLocaleString('en-US')}`
const parseMoney = (s: string) => Number(s.replace(/[^0-9.]/g, '')) || 0

const inputBox =
  'block w-full rounded-xl border border-[var(--color-ink-200)] bg-[var(--surface-base)] py-2.5 text-right font-serif text-base tabular-nums text-[var(--color-off-black)] transition-colors focus:border-[var(--color-off-black)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-off-black)]/10'

/** One input: label and hint on the left, a compact field on the right. */
function Row({ id, label, hint, children }: { id: string; label: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-[var(--color-ink-200)] py-4 first:border-t-0">
      <div className="min-w-0">
        <label htmlFor={id} className="font-serif text-[15px] text-[var(--color-off-black)]">
          {label}
        </label>
        {hint ? <div className="mt-0.5 font-serif text-xs leading-snug text-[var(--color-ink-400)]">{hint}</div> : null}
      </div>
      <div className="w-[8.5rem] shrink-0 sm:w-36">{children}</div>
    </div>
  )
}

function MoneyInput({ id, value, onChange }: { id: string; value: number; onChange: (n: number) => void }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-serif text-base text-[var(--color-ink-400)]">$</span>
      <input
        id={id}
        inputMode="numeric"
        value={value ? value.toLocaleString('en-US') : ''}
        placeholder="0"
        onChange={(e) => onChange(parseMoney(e.target.value))}
        className={`${inputBox} pl-7 pr-3`}
      />
    </div>
  )
}

/**
 * Percent field that keeps what the visitor typed as text, so clearing it and
 * typing "90" shows "90" (not "090") and "2." can become "2.1".
 */
function PercentInput({ id, value, onChange }: { id: string; value: number; onChange: (n: number) => void }) {
  const [text, setText] = useState(String(value))
  return (
    <div className="relative">
      <input
        id={id}
        inputMode="decimal"
        value={text}
        placeholder="0"
        onChange={(e) => {
          const next = e.target.value.replace(/[^0-9.]/g, '').replace(/^0+(?=\d)/, '')
          setText(next)
          onChange(Math.min(100, Number(next) || 0))
        }}
        className={`${inputBox} pl-3 pr-8`}
      />
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-serif text-base text-[var(--color-ink-400)]">%</span>
    </div>
  )
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-white/15 py-3 first:border-t-0">
      <dt className="font-serif text-sm text-white/65">{label}</dt>
      <dd className="font-serif text-lg font-light tabular-nums text-white">{value}</dd>
    </div>
  )
}

export default function GoogleAdsRoiCalculator({
  onApply,
  ctaLabel = 'Get my free Google Ads audit',
}: {
  onApply: () => void
  ctaLabel?: string
}) {
  const ids = useId()
  const [v, setV] = useState(DEFAULTS)
  // Cost per lead follows the sale price until the visitor types their own.
  const [cplOverride, setCplOverride] = useState<number | null>(null)
  const set = (key: keyof typeof DEFAULTS) => (n: number) => setV((prev) => ({ ...prev, [key]: n }))

  const costPerLead = cplOverride ?? autoCostPerLead(v.price)

  // The dashboard's lead value: price × commission × split × close rate (less per-deal closing costs).
  const grossPerClosing = v.price * (v.commission / 100)
  const netPerClosing = grossPerClosing * (v.split / 100) - v.closingCosts
  const leadsPerMonth = costPerLead > 0 ? v.spend / costPerLead : 0
  const leadsPerYear = leadsPerMonth * 12
  const closingsPerYear = leadsPerYear * (v.closeRate / 100)
  const grossCommission = closingsPerYear * grossPerClosing
  const annualSpend = v.spend * 12
  const profit = closingsPerYear * netPerClosing - annualSpend
  const roi = annualSpend > 0 ? (profit / annualSpend) * 100 : NaN

  return (
    <section
      id="roi"
      className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-[var(--surface-base)] py-[var(--seo-section-y)]"
      aria-labelledby={`${ids}-heading`}
    >
      <div className="container-max">
        <SeoReveal>
          <p className="font-serif text-[11px] uppercase tracking-[0.22em] text-[var(--color-ink-400)]">ROI calculator</p>
          <h2 id={`${ids}-heading`} className="mt-3 max-w-3xl font-serif text-3xl font-light tracking-tight text-[var(--color-off-black)] md:text-4xl">
            See how ad spend turns into closings
          </h2>
          <div className="mt-5 h-[2px] w-14 bg-gradient-to-r from-[var(--color-off-black)] via-[var(--color-off-black)]/55 to-transparent sm:w-20" aria-hidden />
          <p className="mt-6 max-w-2xl font-serif text-sm leading-relaxed text-[var(--color-ink-300)]">
            Adjust the numbers to match your market.
          </p>
        </SeoReveal>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
          {/* Inputs */}
          <div className="rounded-2xl border border-[var(--color-ink-200)] bg-white px-5 sm:px-6">
            <Row id={`${ids}-price`} label="Average sale price">
              <MoneyInput id={`${ids}-price`} value={v.price} onChange={set('price')} />
            </Row>
            <Row id={`${ids}-spend`} label="Monthly ad spend" hint="What you pay Google to run the ads.">
              <MoneyInput id={`${ids}-spend`} value={v.spend} onChange={set('spend')} />
            </Row>
            <Row
              id={`${ids}-cpl`}
              label="Cost per lead"
              hint={
                cplOverride === null ? undefined : (
                  <button
                    type="button"
                    onClick={() => setCplOverride(null)}
                    className="underline underline-offset-2 hover:text-[var(--color-off-black)]"
                  >
                    Reset
                  </button>
                )
              }
            >
              <MoneyInput id={`${ids}-cpl`} value={costPerLead} onChange={(n) => setCplOverride(n)} />
            </Row>
            <Row id={`${ids}-close`} label="Lead-to-closing rate" hint="Our historical client average.">
              <PercentInput id={`${ids}-close`} value={v.closeRate} onChange={set('closeRate')} />
            </Row>

            <details className="group border-t border-[var(--color-ink-200)]">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between py-4 font-serif text-[11px] uppercase tracking-[0.2em] text-[var(--color-ink-400)] marker:content-none hover:text-[var(--color-off-black)] [&::-webkit-details-marker]:hidden">
                Advanced
                <span className="text-lg leading-none transition-transform duration-300 group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <div className="pb-2">
                <Row id={`${ids}-commission`} label="Commission rate" hint="Your side of the sale.">
                  <PercentInput id={`${ids}-commission`} value={v.commission} onChange={set('commission')} />
                </Row>
                <Row id={`${ids}-split`} label="Your split" hint="80/20 means you keep 80%.">
                  <PercentInput id={`${ids}-split`} value={v.split} onChange={set('split')} />
                </Row>
                <Row id={`${ids}-costs`} label="Closing costs per deal" hint="Transaction fees and other costs you pay.">
                  <MoneyInput id={`${ids}-costs`} value={v.closingCosts} onChange={set('closingCosts')} />
                </Row>
              </div>
            </details>
          </div>

          {/* Results */}
          <div className="rounded-2xl bg-[var(--color-off-black)] p-6 text-white md:p-8" aria-live="polite">
            <p className="font-serif text-[11px] uppercase tracking-[0.2em] text-white/60">Return on investment</p>
            <p className="mt-2 font-serif text-6xl font-light tabular-nums tracking-tight text-white md:text-7xl">
              {Number.isFinite(roi) ? `${Math.round(roi).toLocaleString('en-US')}%` : '—'}
            </p>

            <dl className="mt-6 border-t border-white/15">
              <Line label="Leads / month" value={Math.round(leadsPerMonth).toLocaleString('en-US')} />
              <Line label="Leads / year" value={Math.round(leadsPerYear).toLocaleString('en-US')} />
              <Line label="Closings / year" value={closingsPerYear.toFixed(1)} />
              <Line label="Gross commission" value={usd(grossCommission)} />
              <Line label="Net profit / year" value={usd(profit)} />
            </dl>

            <button
              type="button"
              onClick={onApply}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-white px-8 font-serif text-[11px] uppercase tracking-[0.2em] text-[var(--color-off-black)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90 hover:shadow-md motion-reduce:hover:translate-y-0"
            >
              {ctaLabel}
            </button>
          </div>
        </div>

        <p className="mt-6 max-w-3xl font-serif text-xs leading-relaxed text-[var(--color-ink-400)]">
          Estimates only. The defaults are DMR&apos;s historical averages across client accounts: a $38 average cost per lead
          and a 2.1% lead-to-closing rate. Results vary by market, budget, and follow-up. Ad spend only; DMR&apos;s
          management fee is not included.
        </p>
      </div>
    </section>
  )
}
