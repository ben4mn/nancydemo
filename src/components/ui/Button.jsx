import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-navy-700 text-white hover:bg-navy-800',
  secondary: 'border-2 border-navy-700 text-navy-700 hover:bg-navy-700 hover:text-white',
  accent: 'bg-rose-300 text-navy-900 hover:bg-rose-400',
}

export default function Button({
  variant = 'primary',
  as,
  href,
  to,
  className = '',
  children,
  ...rest
}) {
  const base = `uppercase tracking-[0.15em] text-sm font-semibold px-8 py-3 transition-colors inline-block ${variants[variant] || variants.primary} ${className}`

  if (to || as === Link) {
    return (
      <Link to={to} className={base} {...rest}>
        {children}
      </Link>
    )
  }

  if (href || as === 'a') {
    return (
      <a href={href} className={base} {...rest}>
        {children}
      </a>
    )
  }

  const Tag = as || 'button'

  return (
    <Tag className={base} {...rest}>
      {children}
    </Tag>
  )
}
