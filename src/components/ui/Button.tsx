import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';
import { Link } from 'react-router-dom';
import { useGsapMagnetic } from '../../hooks/useGsapMagnetic';
import { cn } from '../../utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'dark-pill' | 'cobalt' | 'ghost';

interface BaseButtonProps {
  variant?: ButtonVariant;
  magnetic?: boolean;
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    to?: undefined;
  };

type ExternalAnchorProps = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

type RouterLinkProps = BaseButtonProps & {
  to: string;
  href?: undefined;
  onClick?: () => void;
  ariaLabel?: string;
};

export type ButtonProps =
  | ActionButtonProps
  | ExternalAnchorProps
  | RouterLinkProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-lime text-blueprint-ink font-bold border border-blueprint-ink/15 shadow-[0_8px_24px_-6px_rgba(7,56,50,0.35)] hover:bg-lime-hover hover:-translate-y-0.5 active:translate-y-0',
  cobalt:
    'bg-blueprint text-white font-semibold border border-blueprint hover:bg-blueprint-deep hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-surface text-ink font-semibold border border-border shadow-xs hover:border-accent hover:bg-surface-elevated hover:-translate-y-0.5 active:translate-y-0',
  'dark-pill':
    'bg-blueprint-ink/60 text-white font-semibold border border-white/25 backdrop-blur-md hover:bg-blueprint-ink/85 hover:border-lime/60 hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-transparent text-muted font-medium border border-transparent hover:text-ink hover:bg-surface-elevated',
};

const baseStyles =
  'inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm tracking-tight transition-colors duration-200 cursor-pointer select-none';

export function Button(props: ButtonProps) {
  const { variant = 'primary', magnetic = true, className, children } = props;
  const wrapperRef = useRef<HTMLSpanElement>(null);
  useGsapMagnetic(wrapperRef, magnetic ? 0.24 : 0);

  const classes = cn(baseStyles, variantStyles[variant], className);

  if ('to' in props && typeof props.to === 'string') {
    return (
      <span ref={wrapperRef} className="inline-flex">
        <Link
          to={props.to}
          onClick={props.onClick}
          aria-label={props.ariaLabel}
          className={classes}
        >
          {children}
        </Link>
      </span>
    );
  }

  if ('href' in props && typeof props.href === 'string') {
    const {
      href,
      variant: _variant,
      magnetic: _magnetic,
      className: _className,
      children: _children,
      ...anchorRest
    } = props;
    void _variant;
    void _magnetic;
    void _className;
    void _children;
    return (
      <span ref={wrapperRef} className="inline-flex">
        <a href={href} className={classes} {...anchorRest}>
          {children}
        </a>
      </span>
    );
  }

  const {
    variant: _variant,
    magnetic: _magnetic,
    className: _className,
    children: _children,
    type = 'button',
    ...buttonRest
  } = props;
  void _variant;
  void _magnetic;
  void _className;
  void _children;

  return (
    <span ref={wrapperRef} className="inline-flex">
      <button type={type} className={classes} {...buttonRest}>
        {children}
      </button>
    </span>
  );
}
