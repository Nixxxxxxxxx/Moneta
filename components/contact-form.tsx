"use client";

import { type FormEvent, useMemo, useState } from "react";
import type { FormField } from "@/lib/types";

type ContactFormProps = {
  fields: FormField[];
  submitLabel: string;
  consent: string;
};

type Values = Record<string, string>;
type Errors = Record<string, string>;

export function ContactForm({
  fields,
  submitLabel,
  consent,
}: ContactFormProps) {
  const initialValues = useMemo<Values>(
    () => Object.fromEntries(fields.map((field) => [field.id, ""])),
    [fields],
  );
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});

  const validate = (nextValues: Values) =>
    fields.reduce<Errors>((acc, field) => {
      if (!nextValues[field.id].trim()) {
        acc[field.id] = "Обязательно";
      }

      return acc;
    }, {});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors(validate(values));
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-[32px] bg-white px-8 py-8 shadow-card backdrop-blur-[182px] lg:h-[441px] lg:w-[533px] lg:px-[48px] lg:py-[48px]"
    >
      <div className="space-y-7">
        {fields.map((field) => {
          const hasError = Boolean(errors[field.id]);

          return (
            <label key={field.id} className="relative block h-9">
              <span className="pointer-events-none absolute left-0 top-0 text-[16px] leading-[1.3] text-foreground">
                {field.label}
              </span>
              {hasError ? (
                <span className="absolute right-0 top-0 text-[11px] leading-[1.3] text-[#d83434]">
                  {errors[field.id]}
                </span>
              ) : null}
              <input
                name={field.id}
                value={values[field.id]}
                type={field.type}
                autoComplete={field.autoComplete}
                aria-invalid={hasError}
                className="absolute inset-x-0 top-[14px] h-5 border-0 border-b border-black/15 bg-transparent pb-1 text-[16px] leading-[1.3] text-foreground outline-none placeholder:text-transparent focus:border-[#0044ff]"
                onChange={(event) => {
                  const nextValues = {
                    ...values,
                    [field.id]: event.target.value,
                  };
                  setValues(nextValues);

                  if (errors[field.id]) {
                    setErrors(validate(nextValues));
                  }
                }}
              />
            </label>
          );
        })}
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-full bg-[#0044ff] px-6 text-[18px] leading-[1.3] font-medium text-white transition hover:bg-[#0039da]"
      >
        {submitLabel}
      </button>

      <p className="mx-auto mt-4 max-w-[392px] text-center text-[12px] leading-[1.3] text-muted">
        {consent}
      </p>
    </form>
  );
}
