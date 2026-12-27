import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

type FormTextFieldProps = {
  id: string;
  label: string;
  isRequired: string;
  placeholder?: string;
  type?: 'email' | 'text' | 'password';
  error?: FieldError;
  register: UseFormRegisterReturn;
  description?: string;
};

export function FormTextField({
  id,
  label,
  isRequired,
  placeholder,
  type = 'text',
  error,
  register,
  description,
}: FormTextFieldProps) {
  return (
    <Field>
      <FieldLabel htmlFor={id}>
        {label}
        {isRequired && <span className="text-destructive">*</span>}
      </FieldLabel>
      <Input
        id={id}
        placeholder={placeholder}
        type={type}
        aria-invalid={error ? 'true' : 'false'}
        {...register}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      {error && (
        <FieldDescription className="text-red-500 italic">
          {error.message}
        </FieldDescription>
      )}
    </Field>
  );
}
