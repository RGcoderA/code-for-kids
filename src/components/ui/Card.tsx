import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  hover?: boolean
}

export function Card({ children, className = '', hover = false, ...props }: CardProps) {
  return (
    <div
      className={`rounded-3xl bg-white/95 border-2 border-teal/20 shadow-[0_10px_30px_rgba(11,19,43,0.08)] backdrop-blur-sm ${
        hover ? 'transition-transform hover:-translate-y-1 hover:shadow-lg hover:border-teal/40' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
