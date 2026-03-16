import { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'default' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-green border border-brand-green text-ink-950 hover:bg-brand-green-dim hover:border-brand-green-dim',
  secondary:
    'bg-transparent border border-brand-green/35 text-brand-green hover:border-brand-green hover:bg-brand-green-subtle',
  ghost:
    'bg-transparent border border-white/10 text-ink-300 hover:text-ink-50 hover:border-white/25',
  danger:
    'bg-transparent border border-error/35 text-error hover:border-error hover:bg-error/[0.06]',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-[14px] py-[6px] text-[10px]',
  default: 'px-5 py-[10px] text-label-md',
  lg: 'px-7 py-[14px] text-[12px]',
}

export default function Button({
  variant = 'primary',
  size = 'default',
  className = '',
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center rounded-sm font-mono font-bold uppercase tracking-[0.12em] transition-all duration-normal active:scale-[0.97]',
        variantClasses[variant],
        sizeClasses[size],
        disabled ? 'cursor-not-allowed opacity-40 pointer-events-none' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </button>
  )
}
