/** The one starting price shown on every service page. Change it here. */
export const STARTING_PRICE_LABEL = 'Pricing starts at $250/mo.'

type Props = {
  /** `onDark` for sections with a dark background; default is for light backgrounds. */
  tone?: 'onLight' | 'onDark'
  className?: string
}

/** A quiet pricing line placed low on the page (under the FAQ), not in the hero. */
export default function StartingAtPrice({ tone = 'onLight', className = 'mt-10' }: Props) {
  return (
    <p
      className={`mx-auto max-w-3xl px-6 text-center font-serif text-sm ${
        tone === 'onDark' ? 'text-white/70' : 'text-[var(--color-ink-300)]'
      } ${className}`}
    >
      {STARTING_PRICE_LABEL}
    </p>
  )
}
