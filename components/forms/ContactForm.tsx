"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFormSubmission } from "@/lib/forms/useFormSubmission";
import { Input, Textarea } from "@heroui/input";

import {Form} from "@heroui/form";import { SolidButton } from "@/components/atoms/Button";
import { contactSchema, type ContactFormData } from "@/lib/forms/schemas";
import { CheckIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

interface ContactFormProps {
  serviceSlug?: string;
  formId: string;
}

export const ContactForm = ({ serviceSlug, formId }: ContactFormProps) => {
  const { submit, loading, error } = useFormSubmission();

  const defaultPageType = serviceSlug ? `service:${serviceSlug}` : "contact";

  const { register, handleSubmit, formState: { errors } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { pageType: defaultPageType },
  });

  const onSubmit = (data: ContactFormData) => {
    submit({ ...data, serviceSlug, formId });
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)} validationBehavior="native" className="space-y-6">
      {/* Name Field */}
      <Input
        {...register("name")}
        label="Full Name *"
        placeholder=" "
        isInvalid={!!errors.name}
        errorMessage={errors.name?.message}
        isClearable
        variant="underlined"
        color="primary"
        size="lg"
        labelPlacement="outside"
        classNames={{
          input: "font-sans text-body text-text-light dark:text-text-dark !px-0",
          label: "text-text-light/70 dark:text-text-dark/70",
          inputWrapper: "data-[hover=true]:bg-transparent px-0 group-data-[focus=true]:bg-transparent border-b-2 border-gray-300 dark:border-gray-600 group-data-[focus=true]:border-brand-500 rounded-none focus:scale-[1.02] focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-1 transition-all duration-200",
        }}
      />

      {/* Email Field */}
      <Input
        {...register("email")}
        type="email"
        label="Email Address *"
        placeholder=" "
        isInvalid={!!errors.email}
        errorMessage={errors.email?.message}
        isClearable
        variant="underlined"
        color="primary"
        size="lg"
        labelPlacement="outside"
        classNames={{
          input: "font-sans text-body text-text-light dark:text-text-dark !px-0",
          label: "text-text-light/70 dark:text-text-dark/70",
          inputWrapper: "data-[hover=true]:bg-transparent px-0 group-data-[focus=true]:bg-transparent border-b-2 border-gray-300 dark:border-gray-600 group-data-[focus=true]:border-brand-500 rounded-none focus:scale-[1.02] focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-1 transition-all duration-200",
        }}
      />

      {/* Phone Field */}
      <Input
        {...register("phone")}
        type="tel"
        label="Phone Number *"
        placeholder=" "
        isInvalid={!!errors.phone}
        errorMessage={errors.phone?.message}
        isClearable
        variant="underlined"
        color="primary"
        size="lg"
        labelPlacement="outside"
        classNames={{
          input: "font-sans text-body text-text-light dark:text-text-dark !px-0",
          label: "text-text-light/70 dark:text-text-dark/70",
          inputWrapper: "data-[hover=true]:bg-transparent px-0 group-data-[focus=true]:bg-transparent border-b-2 border-gray-300 dark:border-gray-600 group-data-[focus=true]:border-brand-500 rounded-none focus:scale-[1.02] focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-1 transition-all duration-200",
        }}
      />

      {/* Message Field */}
      <Textarea
        {...register("message")}
        label="Tell us about your situation *"
        placeholder=" "
        isInvalid={!!errors.message}
        errorMessage={errors.message?.message}
        isClearable
        variant="underlined"
        color="primary"
        size="lg"
        labelPlacement="outside"
        classNames={{
          input: "font-sans text-body text-text-light dark:text-text-dark !px-0 resize-none",
          label: "text-text-light/70 dark:text-text-dark/70",
          inputWrapper: "data-[hover=true]:bg-transparent px-0 group-data-[focus=true]:bg-transparent border-b-2 border-gray-300 dark:border-gray-600 group-data-[focus=true]:border-brand-500 rounded-none focus:scale-[1.02] focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-1 transition-all duration-200",
        }}
        rows={4}
      />

      {/* Hidden field to satisfy zod schema for pageType */}
      <input type="hidden" {...register("pageType")} value={defaultPageType} />

      {error && (
        <motion.p
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-red-600 text-sm"
        >
          {error}
        </motion.p>
      )}

      <SolidButton onClick={handleSubmit(onSubmit)} color="brand" className="w-full">
        {loading ? "Sending..." : "Schedule Consultation"}
      </SolidButton>

      {/* Success Animation */}
      {loading && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-black/80 rounded-lg"
        >
          <CheckIcon className="w-16 h-16 text-brand-600" />
        </motion.div>
      )}
    </Form>
  );
};