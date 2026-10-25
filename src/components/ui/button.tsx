import * as React from 'react';
import { cn } from '@/lib/utils';

type ButtonSize = 'lg' | 'md' | 'sm' | 'xs';
type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'unstyled';

type ButtonProps = React.ComponentPropsWithoutRef<'button'> & {
  size?: ButtonSize;
  variant?: ButtonVariant;
  iconOnly?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
};

const sizeClasses: Record<ButtonSize, string> = {
  lg: 'h-9 px-4 text-xs',
  md: 'h-8 px-3.5 text-[11px]',
  sm: 'h-7 px-3 text-[10px]',
  xs: 'h-6 px-2.5 text-[9px]',
};

const iconSizeClasses: Record<ButtonSize, string> = {
  lg: 'size-9',
  md: 'size-8',
  sm: 'size-7',
  xs: 'size-6',
};

const variantClasses: Record<ButtonVariant, string> = {
  solid: 'border border-transparent bg-primary-500 text-white hover:bg-primary-400',
  outline: 'border border-gray-500 bg-transparent text-ink hover:border-ink',
  ghost: 'border border-transparent bg-transparent text-ink hover:bg-light-80',
  unstyled: '',
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, children, size = 'md', variant = 'solid', iconOnly = false, leadingIcon, trailingIcon, type = 'button', ...props }, ref) => (
  <button
    ref={ref}
    type={type}
    className={cn(variant === 'unstyled' ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:pointer-events-none disabled:opacity-50' : 'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors', variant !== 'unstyled' && sizeClasses[size], variant !== 'unstyled' && iconOnly && [iconSizeClasses[size], 'p-0'], variantClasses[variant], className)}
    {...props}
  >
    {leadingIcon}
    {children}
    {trailingIcon}
  </button>
));
Button.displayName = 'Button';

export type { ButtonProps, ButtonSize, ButtonVariant };
export { Button };
