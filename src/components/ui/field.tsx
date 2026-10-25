import * as React from 'react';
import { cn } from '@/lib/utils';

type FieldProps = {
  id?: string;
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function Field({ id, label, helperText, error, required, className, children }: FieldProps) {
  const descriptionId = id ? `${id}-description` : undefined;
  const message = error || helperText;

  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)}>
      {label && (
        <label className="text-xs font-medium text-ink" htmlFor={id}>
          {label}
          {required && <span className="ms-1 text-coral" aria-hidden="true">*</span>}
        </label>
      )}
      {children}
      {message && (
        <p id={descriptionId} className={cn('text-xs leading-5', error ? 'text-danger' : 'text-muted')}>
          {message}
        </p>
      )}
    </div>
  );
}

export type { FieldProps };
