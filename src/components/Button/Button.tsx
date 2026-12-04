import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'dark';

type SharedProps = {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  iconSrc?: string;
  iconAlt?: string;
};

export type ButtonAsButton = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

export type ButtonAsLink = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClass: Record<ButtonVariant, string> = {
  primary: 'btn btn-primary',
  secondary: 'btn btn-secondary',
  dark: 'btn btn-dark',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    children,
    className,
    iconSrc,
    iconAlt = '',
    ...rest
  } = props;
  const classes = [variantClass[variant], className].filter(Boolean).join(' ');
  const content = (
    <>
      {iconSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={iconSrc} alt={iconAlt} width={16} height={16} className="btn-icon" />
      ) : null}
      <span>{children}</span>
    </>
  );

  if ('href' in props && props.href) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    const testId =
      (anchorRest as { 'data-testid'?: string })['data-testid'] ??
      `button-${variant}`;
    return (
      <a href={href} className={classes} {...anchorRest} data-testid={testId}>
        {content}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  const testId =
    (buttonRest as { 'data-testid'?: string })['data-testid'] ??
    `button-${variant}`;
  return (
    <button
      type={buttonRest.type ?? 'button'}
      className={classes}
      {...buttonRest}
      data-testid={testId}
    >
      {content}
    </button>
  );
}
