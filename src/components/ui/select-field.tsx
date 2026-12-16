"use client";

import { cn } from "cn";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface SelectFieldOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectFieldProps {
  value: string | null | undefined;
  options: readonly SelectFieldOption[];
  placeholder: string;
  onValueChange: (value: string) => void;
  onBlur?: () => void;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  "aria-label"?: string;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
}

export function SelectField({
  value,
  options,
  placeholder,
  onValueChange,
  onBlur,
  id,
  name,
  disabled,
  required,
  invalid,
  "aria-label": ariaLabel,
  className,
  triggerClassName,
  contentClassName,
}: SelectFieldProps) {
  const selected = value
    ? options.find((option) => option.value === value)
    : undefined;

  return (
    <Select
      value={value ? value : null}
      onValueChange={(nextValue) => onValueChange(nextValue ?? "")}
      onOpenChange={(open) => {
        if (!open) onBlur?.();
      }}
      disabled={disabled}
      required={required}
      name={name}
    >
      <SelectTrigger
        id={id}
        aria-label={ariaLabel}
        aria-invalid={invalid || undefined}
        className={cn(
          "h-10 w-full rounded-md border-slate-200 bg-white px-3 text-sm",
          triggerClassName,
          className,
        )}
      >
        <SelectValue placeholder={placeholder}>
          {selected?.label ?? placeholder}
        </SelectValue>
      </SelectTrigger>
      <SelectContent className={contentClassName}>
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

interface MultiSelectFieldProps {
  value: readonly string[] | null | undefined;
  options: readonly SelectFieldOption[];
  placeholder: string;
  onValueChange: (value: string[]) => void;
  onBlur?: () => void;
  id?: string;
  name?: string;
  disabled?: boolean;
  invalid?: boolean;
  "aria-label"?: string;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
  description?: string;
}

export function MultiSelectField({
  value,
  options,
  placeholder,
  onValueChange,
  onBlur,
  id,
  name,
  disabled,
  invalid,
  "aria-label": ariaLabel,
  className,
  triggerClassName,
  contentClassName,
  description,
}: MultiSelectFieldProps) {
  const selectedValues = value ?? [];
  const selectedLabels = options
    .filter((option) => selectedValues.includes(option.value))
    .map((option) => option.label);

  return (
    <div className="space-y-1.5">
      <Select
        multiple
        value={selectedValues}
        onValueChange={(nextValue) => onValueChange(nextValue ?? [])}
        onOpenChange={(open) => {
          if (!open) onBlur?.();
        }}
        disabled={disabled}
        name={name}
      >
        <SelectTrigger
          id={id}
          aria-label={ariaLabel}
          aria-invalid={invalid || undefined}
          className={cn(
            "h-10 w-full rounded-md border-slate-200 bg-white px-3 text-sm",
            triggerClassName,
            className,
          )}
        >
          <SelectValue placeholder={placeholder}>
            {selectedLabels.length > 0
              ? selectedLabels.join(", ")
              : placeholder}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className={contentClassName}>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {description && (
        <p className="text-xs text-slate-500">{description}</p>
      )}
    </div>
  );
}
