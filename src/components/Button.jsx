const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const base = 'rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-red-200'
  const variants = {
    primary: 'bg-red-500 text-white hover:bg-red-600',
    secondary: 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100',
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button
