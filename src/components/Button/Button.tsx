import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'dark';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

const variantClass: Record<ButtonVariant, string> = {
  primary: 'btn btn-primary',
  secondary: 'btn btn-secondary',
  dark: 'btn btn-dark',
};

export function Button({
  variant = 'primary',
  children,
  className,
  ...rest
}: ButtonProps) {
  const classes = [variantClass[variant], className].filter(Boolean).join(' ');
  return (
    <button
      type="button"
      className={classes}
      data-testid={`button-${variant}`}
      {...rest}
    >
      {children}
    </button>
  );
}
