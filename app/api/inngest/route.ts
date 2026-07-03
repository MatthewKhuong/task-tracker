import { serve } from "inngest/next";
import { inngest } from "@/lib/inngest";
import { sendVerificationEmailEvent } from "@/app/features/auth/events/sign-up-verification";
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [sendVerificationEmailEvent],
});
