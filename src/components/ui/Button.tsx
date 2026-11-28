import type { ButtonHTMLAttributes, ReactNode } from 'react'

const variants = {
  primary:
    'bg-teal hover:brightness-95 text-navy shadow-md shadow-teal/30 border-b-4 border-steel active:border-b-0 active:translate-y-1',
  secondary:
    'bg-white hover:bg-sky-50 text-navy border-2 border-steel/30 shadow-sm',
  accent:
    'bg-aqua hover:brightness-95 text-navy shadow-md shadow-aqua/40 border-b-4 border-teal active:border-b-0 active:translate-y-1',
  mint: 'bg-teal hover:brightness-95 text-navy shadow-md shadow-teal/30 border-b-4 border-steel active:border-b-0 active:translate-y-1',
  ghost: 'bg-transparent hover:bg-white/70 text-steel',
  danger:
    'bg-midnight hover:bg-navy text-aqua border-b-4 border-steel active:border-b-0 active:translate-y-1',
} as const

const sizes = {
  sm: 'text-sm px-3 py-1.5 rounded-xl gap-1.5',
  md: 'text-base px-5 py-2.5 rounded-2xl gap-2',
  lg: 'text-lg px-7 py-3.5 rounded-2xl gap-2',
} as const

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center font-bold transition-all disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
