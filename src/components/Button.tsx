import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowIcon } from './ArrowIcon'

type Variant = 'primary' | 'dark' | 'light' | 'line'

const fills: Record<Variant, string> = {
  primary: 'chamfer [--fill:var(--colour-sage)] text-black',
  dark: 'chamfer [--fill:var(--colour-black)] text-white',
  light: 'chamfer [--fill:var(--colour-white)] text-black',
  line: 'chamfer-line [--cut:12px] text-black',
}

type Common = { variant?: Variant; icon?: ReactNode; full?: boolean; size?: 'md' | 'lg'; children: ReactNode }

function classes(variant: Variant, full?: boolean, size: 'md' | 'lg' = 'lg') {
  return [
    fills[variant],
    'group label inline-flex items-center justify-between gap-6 px-5 text-[17px] select-none',
    size === 'lg' ? 'min-h-[56px]' : 'min-h-[44px] text-[15px]',
    full ? 'w-full' : '',
    'transition-[transform,filter] duration-150 ease-out hover:brightness-[1.06] active:scale-[0.97]',
  ].join(' ')
}

export const Arrow = ({ dir = 'se' }: { dir?: 'se' | 'e' | 's' }) => (
  <span
    aria-hidden="true"
    className={`inline-flex transition-transform duration-200 ease-out ${dir === 'se' ? 'group-hover:translate-x-0.5 group-hover:translate-y-0.5' : dir === 'e' ? 'group-hover:translate-x-1' : 'group-hover:translate-y-1'}`}
  >
    <ArrowIcon dir={dir} />
  </span>
)

export function ButtonLink({ variant = 'primary', icon = <Arrow />, full, size, children, className = '', ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${classes(variant, full, size)} ${className}`} {...rest}>
      <span>{children}</span>
      {icon}
    </a>
  )
}

export function Button({ variant = 'primary', icon = <Arrow />, full, size, children, className = '', ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${classes(variant, full, size)} ${className}`} {...rest}>
      <span>{children}</span>
      {icon}
    </button>
  )
}
