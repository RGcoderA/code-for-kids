/** Kid-friendly brand illustrations (transparent PNGs in /public/illustrations). */
export const ILLUSTRATIONS = {
  brandLogo: '/illustrations/brand-logo.png',
  kidCoder: '/illustrations/kid-coder.png',
  laptopStudio: '/illustrations/laptop-studio.png',
  pythonLogo: '/illustrations/python-logo.png',
  blocks: '/illustrations/blocks.png',
  book: '/illustrations/book.png',
  rocket: '/illustrations/rocket.png',
  badge: '/illustrations/badge.png',
  trophy: '/illustrations/trophy.png',
  stars: '/illustrations/stars.png',
  controller: '/illustrations/controller.png',
  gradCap: '/illustrations/grad-cap.png',
  helpKat: '/illustrations/help-kat.png',
} as const

export type IllustrationKey = keyof typeof ILLUSTRATIONS
