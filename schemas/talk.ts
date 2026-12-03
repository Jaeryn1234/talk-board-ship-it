import { z } from "zod";

export const talkSchema = z.object({
  name: z
    .string()
    .min(2, { error: "Tell us your name." })
    .max(60, { error: "Keep it under 60 characters." }),
  title: z
    .string()
    .min(10, { error: "At least 10 characters, so people know what it is." })
    .max(80, { error: "Keep the title under 80 characters." }),
  abstract: z
    .string()
    .min(30, { error: "At least 30 characters. Sell it to us." })
    .max(300, { error: "Keep it under 300 characters." }),
});

export type TalkInput = z.infer<typeof talkSchema>;

export const acceptSchema = z.object({
  accepted: z.boolean({ error: "accepted must be true or false." }),
});
