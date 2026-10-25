import * as React from 'react';
import { cn } from '@/lib/utils';
import { Field } from '@/components/ui/field';

type ControlSize = 'lg' | 'md' | 'sm' | 'xs';

type InputProps = Omit<React.ComponentPropsWithRef<'input'>, 'className' | 'size'> & {
  className?: string;
  size?: ControlSize;
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  error?: React.ReactNode;
  fieldClassName?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type = 'text', size = 'md', label, helperText, error, fieldClassName, leadingIcon, trailingIcon, id, required, disabled, 'aria-describedby': ariaDescribedBy, 'aria-invalid': ariaInvalid, ...props }, ref) => {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-description`;
  const control = (
    <div className="relative w-full">
      {leadingIcon && <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true">{leadingIcon}</span>}
      <input
        id={inputId}
        type={type}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={cn(ariaDescribedBy, (helperText || error) && descriptionId) || undefined}
         className={cn('flex w-full rounded-md border bg-transparent px-3 text-ink ring-offset-paper placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-50', error ? 'border-danger' : 'border-line', { 'h-12 py-3 text-sm': size === 'lg', 'h-10 py-2 text-sm': size === 'md', 'h-8 py-1.5 text-xs': size === 'sm', 'h-7 py-1 text-[11px]': size === 'xs' }, leadingIcon && 'ps-10', trailingIcon && 'pe-10', className)}
        ref={ref}
        {...props}
      />
      {trailingIcon && <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true">{trailingIcon}</span>}
    </div>
  );

  return label || helperText || error ? <Field id={inputId} label={label} helperText={helperText} error={error} required={required} className={fieldClassName}>{control}</Field> : control;
});
Input.displayName = 'Input';

export type { ControlSize, InputProps };
export { Input };
