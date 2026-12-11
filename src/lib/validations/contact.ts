import { z } from "zod";

export const AUDIENCE_OPTIONS = [
  { value: "planner", label: "Professional Event Planner" },
  { value: "individual", label: "Individual Planning an Event" },
  { value: "venue_partner", label: "Venue / Vendor Partner" },
  { value: "other", label: "General Inquiry" },
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  audienceType: z.enum(["planner", "individual", "venue_partner", "other"]),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject.")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters).")
    .max(2000, "Message must be 2000 characters or fewer."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
