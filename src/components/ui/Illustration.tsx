import { ILLUSTRATIONS, type IllustrationKey } from '@/assets/illustrations'

interface Props {
  name: IllustrationKey
  alt: string
  className?: string
  decorative?: boolean
}

export function Illustration({ name, alt, className = '', decorative = false }: Props) {
  return (
    <img
      src={ILLUSTRATIONS[name]}
      alt={decorative ? '' : alt}
      aria-hidden={decorative || undefined}
      className={`select-none pointer-events-none object-contain drop-shadow-md ${className}`}
      draggable={false}
    />
  )
}
