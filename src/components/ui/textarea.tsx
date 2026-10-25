import * as React from 'react';
import { Field } from '@/components/ui/field';
import { cn } from '@/lib/utils';

type TextareaSize = 'lg' | 'md' | 'sm' | 'xs';

type TextareaProps = Omit<React.ComponentPropsWithRef<'textarea'>, 'className'> & {
  className?: string;
  size?: TextareaSize;
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  error?: React.ReactNode;
  fieldClassName?: string;
};

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, size = 'md', label, helperText, error, fieldClassName, id, required, disabled, 'aria-describedby': ariaDescribedBy, 'aria-invalid': ariaInvalid, ...props }, ref) => {
  const generatedId = React.useId();
  const textareaId = id ?? generatedId;
  const descriptionId = `${textareaId}-description`;
  const control = (
    <textarea
      id={textareaId}
      ref={ref}
      required={required}
      disabled={disabled}
      aria-invalid={error ? true : ariaInvalid}
      aria-describedby={cn(ariaDescribedBy, (helperText || error) && descriptionId) || undefined}
       className={cn('flex w-full resize-y rounded-md border bg-transparent px-3 text-ink ring-offset-paper placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-50', error ? 'border-danger' : 'border-line', { 'min-h-32 py-3 text-sm': size === 'lg', 'min-h-24 py-2 text-sm': size === 'md', 'min-h-20 py-1.5 text-xs': size === 'sm', 'min-h-16 py-1 text-[11px]': size === 'xs' }, className)}
      {...props}
    />
  );

  return label || helperText || error ? <Field id={textareaId} label={label} helperText={helperText} error={error} required={required} className={fieldClassName}>{control}</Field> : control;
});
Textarea.displayName = 'Textarea';

export type { TextareaProps, TextareaSize };
export { Textarea };
