import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes
} from "react";

type BaseFieldProps = {
  id: string;
  label: string;
  hint?: string;
};

type TextInputProps = BaseFieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
    multiline?: false;
  };

type TextareaProps = BaseFieldProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> & {
    multiline: true;
  };

export type FormFieldProps = TextInputProps | TextareaProps;

export function FormField({
  id,
  label,
  hint,
  multiline,
  ...props
}: FormFieldProps) {
  const inputProps = props as Omit<InputHTMLAttributes<HTMLInputElement>, "id">;
  const textareaProps = props as Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    "id"
  >;

  return (
    <label className="form-field" htmlFor={id}>
      <span>{label}</span>
      {multiline ? (
        <textarea id={id} {...textareaProps} />
      ) : (
        <input id={id} {...inputProps} />
      )}
      {hint ? <small>{hint}</small> : null}
    </label>
  );
}
