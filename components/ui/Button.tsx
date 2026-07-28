import {ReactNode} from 'react'

type ButtonVariant = "primary" | "secondary"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary hover:bg-primary-hover text-white',
  secondary: 'bg-transparent border border-border-soft hover:bg-surface text-secondary',
}

const Button = ({children, variant = "primary", fullWidth = false, ...props}: ButtonProps) => {
  return (
    <button
      className={`
        flex items-center gap-2 font-semibold px-6 py-3 rounded-lg transition-colors 
        ${variantStyles[variant]}
        ${fullWidth ? 'w-full justify-center' : ''}
      `}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button