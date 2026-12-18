import { z } from "zod";
import { DROP_OPTIONAL, JOURNEY_TYPE_VALUES } from "@/lib/constants";
import { todayIST } from "@/lib/format";

/** Validation for the quick booking widget. Loaded only when the widget is first validated. */
export const searchSchema = z
  .object({
    journeyType: z.enum(JOURNEY_TYPE_VALUES),
    pickup: z.string().trim().min(2, "Enter pickup location"),
    drop: z.string().trim().optional(),
    date: z.string().min(1, "Select travel date"),
    returnDate: z.string().optional(),
    time: z.string().optional(),
    passengers: z.string().regex(/^\d{1,3}$/, "Enter passengers"),
    vehicle: z.string().optional(),
  })
  .superRefine((v, ctx) => {
    if (!DROP_OPTIONAL.includes(v.journeyType) && !(v.drop && v.drop.length >= 2))
      ctx.addIssue({ code: "custom", path: ["drop"], message: "Enter drop location" });
    if (v.date && v.date < todayIST()) ctx.addIssue({ code: "custom", path: ["date"], message: "Date is in the past" });
    if (v.journeyType === "ROUND_TRIP" && !v.returnDate)
      ctx.addIssue({ code: "custom", path: ["returnDate"], message: "Select return date" });
    if (v.returnDate && v.returnDate < v.date)
      ctx.addIssue({ code: "custom", path: ["returnDate"], message: "Must be after travel date" });
  });

export type SearchValues = z.infer<typeof searchSchema>;

