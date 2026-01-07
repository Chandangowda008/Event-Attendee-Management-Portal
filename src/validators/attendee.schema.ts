import { z } from "zod";

/**
 * Zod schema for validating attendee registration data
 */
export const attendeeSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  eventId: z.string().min(1, "Event ID is required"),
});

/**
 * Type inference from the attendee schema
 */
export type AttendeeFormData = z.infer<typeof attendeeSchema>;

/**
 * Schema for the attendee form (without eventId, which is passed separately)
 */
export const attendeeFormSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
});

export type AttendeeFormInput = z.infer<typeof attendeeFormSchema>;
