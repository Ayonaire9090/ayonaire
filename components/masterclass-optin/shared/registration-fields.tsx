"use client";

import type { ReactNode } from "react";
import type { UseFormReturn } from "react-hook-form";
import { cn } from "@/lib/utils";
import type { MasterclassRegistrationValues } from "@/schemas/masterclass-registration";

type Variant = "dark" | "light";

const styles: Record<Variant, { label: string; input: string; error: string }> = {
  // pop-up: labels hidden, white inputs on the dark card
  dark: {
    label: "sr-only",
    input:
      "block h-14 w-full appearance-none rounded-[9px] border-2 border-transparent bg-white px-[18px] text-[15.5px] font-medium leading-none text-[#1E1B19] shadow-[0_2px_0_rgba(0,0,0,.08)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#8B827B] focus:border-[#F0641E] focus:shadow-[0_0_0_4px_rgba(240,100,30,.28)] aria-[invalid=true]:border-[#FF8A4C]",
    error: "mx-0.5 mt-1.5 block text-left text-[12.5px] font-semibold not-italic leading-[1.4] text-[#FFB08A]",
  },
  // inline form on a white panel: visible labels
  light: {
    label: "mb-[7px] block text-[15px] font-bold leading-[1.4]",
    input:
      "min-h-14 w-full rounded-[14px] border-[1.5px] border-[#D9BBA6] bg-[#FFFBF8] px-[18px] py-3.5 text-base font-medium text-[#1C1512] placeholder:text-[#8A6E5C] focus:border-[#B8450F] focus:outline-[3px] focus:outline-[rgba(244,103,32,.35)] aria-[invalid=true]:border-[#B3261E]",
    error: "block text-sm font-semibold not-italic leading-normal text-[#B3261E]",
  },
};

type RegistrationFieldsProps = {
  form: UseFormReturn<MasterclassRegistrationValues>;
  serverError: string | null;
  idPrefix: string;
  variant: Variant;
  placeholders?: { fullName: string; email: string; phoneNumber: string };
  submit: ReactNode;
  footer?: ReactNode;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  className?: string;
};

/** Name, email and WhatsApp fields with validation messages. The look is set by `variant`. */
export function RegistrationFields({
  form,
  serverError,
  idPrefix,
  variant,
  placeholders = { fullName: "Full Name", email: "Your Best Email Address", phoneNumber: "WhatsApp Number" },
  submit,
  footer,
  onSubmit,
  className,
}: RegistrationFieldsProps) {
  const s = styles[variant];
  const {
    register,
    formState: { errors },
  } = form;

  const fields = [
    { name: "fullName", label: "Full Name", type: "text", autoComplete: "name", inputMode: undefined },
    { name: "email", label: "Email Address", type: "email", autoComplete: "email", inputMode: "email" },
    { name: "phoneNumber", label: "WhatsApp Number", type: "tel", autoComplete: "tel", inputMode: "tel" },
  ] as const;

  return (
    <form noValidate onSubmit={onSubmit} className={cn("grid text-left", className)}>
      {fields.map((f) => {
        const id = `${idPrefix}-${f.name}`;
        const error = errors[f.name]?.message;
        return (
          <div key={f.name}>
            <label htmlFor={id} className={s.label}>
              {f.label}
            </label>
            <input
              id={id}
              type={f.type}
              autoComplete={f.autoComplete}
              inputMode={f.inputMode}
              placeholder={placeholders[f.name]}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : undefined}
              className={s.input}
              {...register(f.name)}
            />
            {error && (
              <em id={`${id}-error`} className={s.error}>
                {error}
              </em>
            )}
          </div>
        );
      })}
      {serverError && (
        <p role="alert" className={cn(s.error, "text-center text-sm")}>
          {serverError}
        </p>
      )}
      {submit}
      {footer}
    </form>
  );
}
