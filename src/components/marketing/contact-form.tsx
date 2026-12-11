"use client";

import * as React from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  AUDIENCE_OPTIONS,
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

type FieldErrors = Partial<Record<keyof ContactFormValues, string[]>>;

export function ContactForm({ initialSubject = "" }: { initialSubject?: string }) {
  const [values, setValues] = React.useState<ContactFormValues>({
    name: "",
    email: "",
    audienceType: "planner",
    subject: initialSubject,
    message: "",
  });
  const [fieldErrors, setFieldErrors] = React.useState<FieldErrors>({});
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [submittedMessage, setSubmittedMessage] = React.useState<string | null>(
    null
  );

  function handleChange<K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        } else {
          setServerError(data.error ?? "Something went wrong. Please try again.");
        }
        return;
      }

      setSubmittedMessage(
        data.message ?? "Thank you for contacting PlanVista. We will respond shortly."
      );
      setValues({
        name: "",
        email: "",
        audienceType: "planner",
        subject: "",
        message: "",
      });
    } catch {
      setServerError("Network error while sending your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedMessage) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-sand bg-alabaster p-8 text-center"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-bronze/15 text-bronze-dark">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-serif text-2xl font-semibold text-obsidian">
          Inquiry Sent
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate">
          {submittedMessage}
        </p>
        <Button
          variant="outline"
          size="md"
          className="mt-6"
          onClick={() => setSubmittedMessage(null)}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-sand bg-alabaster p-6 sm:p-8 shadow-[0_8px_30px_rgba(20,20,20,0.03)]"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Full Name
          </label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Alex Rivera"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            hasError={Boolean(fieldErrors.name)}
            aria-invalid={Boolean(fieldErrors.name)}
          />
          {fieldErrors.name?.[0] ? (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.name[0]}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Email Address
          </label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@example.com"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            hasError={Boolean(fieldErrors.email)}
            aria-invalid={Boolean(fieldErrors.email)}
          />
          {fieldErrors.email?.[0] ? (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.email[0]}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-audience"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            I am a...
          </label>
          <select
            id="contact-audience"
            name="audienceType"
            value={values.audienceType}
            onChange={(e) =>
              handleChange(
                "audienceType",
                e.target.value as ContactFormValues["audienceType"]
              )
            }
            className="flex h-11 w-full rounded-xl border border-sand bg-alabaster px-3.5 text-sm text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/60"
          >
            {AUDIENCE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Subject
          </label>
          <Input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="Partnership, Studio Plan, or General Question"
            value={values.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            hasError={Boolean(fieldErrors.subject)}
            aria-invalid={Boolean(fieldErrors.subject)}
          />
          {fieldErrors.subject?.[0] ? (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.subject[0]}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian"
        >
          Message
        </label>
        <Textarea
          id="contact-message"
          name="message"
          placeholder="Tell us about your event planning workflow, venue needs, or questions about PlanVista..."
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          hasError={Boolean(fieldErrors.message)}
          aria-invalid={Boolean(fieldErrors.message)}
        />
        {fieldErrors.message?.[0] ? (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.message[0]}</p>
        ) : null}
      </div>

      {serverError ? (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {serverError}
        </p>
      ) : null}

      <div className="mt-6">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
          disabled={submitting}
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            "Send Inquiry"
          )}
        </Button>
      </div>
    </form>
  );
}
