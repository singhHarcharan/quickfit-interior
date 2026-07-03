import { motion } from 'framer-motion'
import { cn } from '../../utils'

/** Animated segmented filter pills with a sliding active indicator. */
export default function FilterPills({ options, active, onChange, idBase = 'filter' }) {
  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      {options.map((option) => {
        const isActive = active === option
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cn(
              'relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300',
              isActive ? 'text-primary' : 'text-body hover:text-primary'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={`${idBase}-active`}
                className="absolute inset-0 rounded-full bg-gold-gradient shadow-gold"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{option}</span>
          </button>
        )
      })}
    </div>
  )
}
