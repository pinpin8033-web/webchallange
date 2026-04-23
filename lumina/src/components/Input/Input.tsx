/* eslint-disable @typescript-eslint/ban-ts-comment */
import { type InputHTMLAttributes, forwardRef } from 'react';
import './Input.scss';

interface InputProps extends InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string;
  error?: string;
  multiline?: boolean;
}

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  ({ label, error, required, multiline, ...props }, ref) => {
    const Element = multiline ? 'textarea' : 'input';
    return (
      <div className="form-group">
        <label htmlFor={props.id}>
          {label} {required && <span className="req" aria-hidden="true">*</span>}
        </label>
        {/* @ts-expect-error */}
        <Element ref={ref} className={`input ${error ? 'is-error' : ''}`} aria-invalid={!!error} {...props} />
        {error && <span className="form-error is-visible" role="alert">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';