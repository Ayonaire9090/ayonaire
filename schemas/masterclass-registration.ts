import { z } from "zod";

export const MasterclassRegistrationSchema = z.object({
  fullName: z.string().trim().min(2, { message: "Please enter your full name." }),
  email: z.string().trim().email({ message: "Please enter a valid email address." }),
  phoneNumber: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length >= 10, {
      message: "Please enter your WhatsApp number with country code.",
    }),
});

export type MasterclassRegistrationValues = z.infer<typeof MasterclassRegistrationSchema>;
