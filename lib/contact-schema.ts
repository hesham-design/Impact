import { z } from "zod";
import { enquiryTopics } from "@/content/site";

const topicValues = enquiryTopics.map((t) => t.value) as [string, ...string[]];

/** A required text field whose every failure (missing, wrong type, too short) shows one plain message. */
const text = (message: string, min: number, max: number) =>
  z.string({ error: message }).trim().min(min, message).max(max, `Keep this under ${max} characters.`);

export const contactSchema = z.object({
  name: text("Enter your full name.", 2, 120),
  company: text("Enter your company or organisation.", 2, 160),
  position: text("Enter your position.", 2, 120),
  email: z
    .string({ error: "Enter your business email address." })
    .trim()
    .max(200)
    .pipe(z.email({ error: "Enter a valid email address, such as name@company.com." })),
  topic: z.enum(topicValues, { error: "Choose the topic closest to your enquiry." }),
  message: z
    .string({ error: "Tell us briefly what you would like to discuss." })
    .trim()
    .min(20, "Tell us a little more: at least 20 characters.")
    .max(4000, "Keep your message under 4,000 characters."),
  consent: z.literal(true, { error: "Confirm that we may use your details to respond." }),
  // Anti-spam fields
  website: z.string().max(0).optional().default(""), // honeypot, must stay empty
  startedAt: z.coerce.number().int().positive(),
  turnstileToken: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
