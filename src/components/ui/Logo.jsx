import { cn } from '../../utils'

/**
 * Wordmark logo with a bespoke "Q" monogram tile.
 * `dark` = dark text (used on light backgrounds / after scroll).
 */
export default function Logo({ dark = false, className }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gold-gradient shadow-gold">
        <span className="font-heading text-xl font-bold text-primary">Q</span>
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-white" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading text-lg font-bold tracking-tight',
            dark ? 'text-primary' : 'text-white'
          )}
        >
          QuickFit
        </span>
        <span
          className={cn(
            'text-[0.62rem] font-medium uppercase tracking-[0.22em]',
            dark ? 'text-accent-dark' : 'text-accent-light'
          )}
        >
          Kitchen &amp; Bedroom
        </span>
      </span>
    </span>
  )
}
