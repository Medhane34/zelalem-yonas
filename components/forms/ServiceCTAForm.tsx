// components/forms/ServiceCTAForm.tsx
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFormSubmission } from "@/lib/forms/useFormSubmission";
import { Input, Textarea } from "@heroui/input";
import { SolidButton } from "@/components/atoms/Button";
import type { FormField } from "@/types/services";
import { contactSchema } from "@/lib/forms/schemas";
import type { ContactFormData } from "@/lib/forms/schemas";

interface ServiceCTAFormProps {
  serviceSlug: string;
  pageType: string;
  formId: string;
  formFields: FormField[];
}

export const ServiceCTAForm = ({
  serviceSlug,
  pageType,
  formId,
  formFields,
}: ServiceCTAFormProps) => {
  const { submit, loading, error } = useFormSubmission();
  const [consentError, setConsentError] = useState<string | null>(null);

  // The email endpoint and the shared schema expect `message`; service fields
  // supply the practice-specific questions around it.
  const { register, handleSubmit, getValues, formState: { errors } } =
    useForm<ContactFormData>({
      resolver: zodResolver(contactSchema),
      defaultValues: { pageType, message: "" },
    });

  const textFields = formFields.filter(
    (field) => field.type === "text" || field.type === "email" || field.type === "tel",
  );
  const selectFields = formFields.filter((field) => field.type === "select");
  const textareaField = formFields.find((field) => field.type === "textarea");
  const consentField = formFields.find((field) => field.type === "checkbox");

  const onSubmit = (data: ContactFormData) => {
    const values = getValues() as unknown as Record<string, unknown>;

    if (consentField && !values[consentField.name]) {
      setConsentError("Please confirm we may contact you.");
      return;
    }
    setConsentError(null);

    // Anything the shared schema does not know about travels inside the message
    // so it reaches the inbox instead of being dropped.
    const extraLines = formFields
      .filter(
        (field) =>
          field.name !== consentField?.name &&
          field.type !== "textarea" &&
          !["name", "email", "phone"].includes(field.name),
      )
      .map((field) => {
        const value = values[field.name];
        return value ? `${field.label}: ${String(value)}` : null;
      })
      .filter((line): line is string => line !== null);

    const message =
      extraLines.length > 0
        ? `${data.message}\n\n${extraLines.join("\n")}`
        : data.message;

    submit({ ...data, message, serviceSlug, pageType, formId });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      data-ga-id={formId}
      className="space-y-6"
      noValidate
    >
      {textFields.map((field) => (
        <Input
          key={field.name}
          {...(register(field.name as any) as any)}
          type={field.type === "email" ? "email" : field.type === "tel" ? "tel" : "text"}
          label={`${field.label}${field.required ? " *" : ""}`}
          placeholder=" "
          labelPlacement="outside"
          variant="underlined"
          color="primary"
          size="lg"
          isInvalid={!!(errors as any)[field.name]}
          errorMessage={(errors as any)[field.name]?.message}
          classNames={{
            input:
              "font-sans text-body text-text-light dark:text-text-dark !px-0",
            label: "text-text-light/70 dark:text-text-dark/70",
            inputWrapper:
              "data-[hover=true]:bg-transparent px-0 group-data-[focus=true]:bg-transparent border-b-2 border-gray-300 dark:border-gray-600 group-data-[focus=true]:border-brand-500 rounded-none transition-colors",
          }}
        />
      ))}

      {selectFields.map((field) => (
        <div key={field.name}>
          <label
            htmlFor={`service-${field.name}`}
            className="mb-1 block text-sm font-medium text-text-light/70 dark:text-text-dark/70"
          >
            {field.label}
            {field.required ? " *" : ""}
          </label>
          <select
            id={`service-${field.name}`}
            {...(register(field.name as any) as any)}
            className="w-full border-b-2 border-gray-300 bg-transparent px-0 py-2 font-sans text-body text-text-light transition-colors focus:border-brand-500 focus:outline-none dark:border-gray-600 dark:text-text-dark"
          >
            <option value="">Select…</option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      ))}

      <Textarea
        {...register("message")}
        label={`${textareaField?.label ?? "Tell us about your situation"} *`}
        placeholder=" "
        labelPlacement="outside"
        variant="underlined"
        color="primary"
        size="lg"
        rows={4}
        isInvalid={!!errors.message}
        errorMessage={errors.message?.message}
        classNames={{
          input:
            "font-sans text-body text-text-light dark:text-text-dark !px-0 resize-none",
          label: "text-text-light/70 dark:text-text-dark/70",
          inputWrapper:
            "data-[hover=true]:bg-transparent px-0 group-data-[focus=true]:bg-transparent border-b-2 border-gray-300 dark:border-gray-600 group-data-[focus=true]:border-brand-500 rounded-none transition-colors",
        }}
      />

      {consentField && (
        <div className="flex items-start gap-2">
          <input
            id={`service-${consentField.name}`}
            type="checkbox"
            {...(register(consentField.name as any) as any)}
            className="mt-1 h-4 w-4 shrink-0 accent-brand-600"
          />
          <label
            htmlFor={`service-${consentField.name}`}
            className="text-sm text-text-light dark:text-text-dark"
          >
            {consentField.label}
          </label>
        </div>
      )}

      {(consentError || error) && (
        <p className="text-sm text-red-600">{consentError ?? error}</p>
      )}

      <SolidButton type="submit" color="brand" className="w-full">
        {loading ? "Sending..." : "Schedule Consultation"}
      </SolidButton>
    </form>
  );
};
