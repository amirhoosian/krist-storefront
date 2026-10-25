import * as React from 'react';
import { CaretDown } from '@/components/icons';
import { Field } from '@/components/ui/field';
import { cn } from '@/lib/utils';

type SelectSize = 'lg' | 'md' | 'sm' | 'xs';

type SelectProps = Omit<React.ComponentPropsWithRef<'select'>, 'className' | 'size'> & {
  className?: string;
  size?: SelectSize;
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  error?: React.ReactNode;
  fieldClassName?: string;
  leadingIcon?: React.ReactNode;
};

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({ className, size = 'md', label, helperText, error, fieldClassName, leadingIcon, id, required, disabled, children, 'aria-describedby': ariaDescribedBy, 'aria-invalid': ariaInvalid, ...props }, ref) => {
  const generatedId = React.useId();
  const selectId = id ?? generatedId;
  const descriptionId = `${selectId}-description`;
  const control = (
    <div className="relative w-full">
      {leadingIcon && <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true">{leadingIcon}</span>}
      <select
        id={selectId}
        ref={ref}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={cn(ariaDescribedBy, (helperText || error) && descriptionId) || undefined}
         className={cn('flex w-full appearance-none rounded-md border bg-transparent px-3 pe-9 text-ink ring-offset-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-50', error ? 'border-danger' : 'border-line', { 'h-12 py-3 text-sm': size === 'lg', 'h-10 py-2 text-sm': size === 'md', 'h-8 py-1.5 text-xs': size === 'sm', 'h-7 py-1 text-[11px]': size === 'xs' }, leadingIcon && 'ps-10', className)}
        {...props}
      >
        {children}
      </select>
      <CaretDown aria-hidden="true" size={16} className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted" />
    </div>
  );

  return label || helperText || error ? <Field id={selectId} label={label} helperText={helperText} error={error} required={required} className={fieldClassName}>{control}</Field> : control;
});
Select.displayName = 'Select';

export type { SelectProps, SelectSize };
export { Select };
