import { z } from "zod";
import { DROP_OPTIONAL, JOURNEY_TYPE_VALUES, type JourneyTypeValue } from "@/lib/constants";
import { normalizePhone, todayIST } from "@/lib/format";

const dateStr = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Booking enquiry schema — shared by the client form (React Hook Form) and the
 * server action. All values are strings as submitted by the form.
 */
export const enquirySchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name").max(80, "Name is too long"),
    mobile: z
      .string()
      .trim()
      .min(1, "Mobile number is required")
      .refine((v) => normalizePhone(v) !== null, "Enter a valid mobile number (e.g. 98765 43210)"),
    whatsapp: z
      .string()
      .trim()
      .optional()
      .refine((v) => !v || normalizePhone(v) !== null, "Enter a valid WhatsApp number"),
    email: z.union([z.literal(""), z.email("Enter a valid email address")]).optional(),
    pickupLocation: z.string().trim().min(2, "Enter a pickup location").max(120),
    dropLocation: z.string().trim().max(120).optional(),
    journeyType: z.enum(JOURNEY_TYPE_VALUES, { message: "Choose a journey type" }),
    pickupDate: z.string().regex(dateStr, "Select a travel date"),
    pickupTime: z
      .string()
      .optional()
      .refine((v) => !v || /^\d{2}:\d{2}$/.test(v), "Select a valid time"),
    returnDate: z
      .string()
      .optional()
      .refine((v) => !v || dateStr.test(v), "Select a valid return date"),
    passengers: z
      .string()
      .regex(/^\d{1,3}$/, "Enter number of passengers")
      .refine((v) => Number(v) >= 1 && Number(v) <= 120, "Passengers must be between 1 and 120"),
    vehicleCategory: z.string().max(80).optional(),
    specialRequirements: z.string().trim().max(1000, "Please keep this under 1000 characters").optional(),
    /** Honeypot — must stay empty. */
    company: z.string().max(0).optional(),
  })
  .superRefine((v, ctx) => {
    if (!DROP_OPTIONAL.includes(v.journeyType as JourneyTypeValue) && !(v.dropLocation && v.dropLocation.length >= 2)) {
      ctx.addIssue({ code: "custom", path: ["dropLocation"], message: "Enter a drop location" });
    }
    if (v.pickupDate && v.pickupDate < todayIST()) {
      ctx.addIssue({ code: "custom", path: ["pickupDate"], message: "Travel date cannot be in the past" });
    }
    if (v.journeyType === "ROUND_TRIP" && !v.returnDate) {
      ctx.addIssue({ code: "custom", path: ["returnDate"], message: "Select a return date for round trips" });
    }
    if (v.returnDate && v.pickupDate && v.returnDate < v.pickupDate) {
      ctx.addIssue({ code: "custom", path: ["returnDate"], message: "Return date must be after the travel date" });
    }
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
