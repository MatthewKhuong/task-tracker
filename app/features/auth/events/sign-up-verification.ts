import { inngest, signUpVerificationEvent } from "@/lib/inngest";
import { sendEmailVerification } from "../actions/send-email-verification";

export const sendVerificationEmailEvent = inngest.createFunction(
  {
    id: "send-verification-email",
    triggers: [{ event: signUpVerificationEvent }],
  },
  async ({ event }) => {
    const { email, verificationCode } = event.data;

    const result = await sendEmailVerification({ email, verificationCode });

    if (result.error) {
      throw new Error(`${result.error.name}: ${result.error.message}`);
    }

    return { event, body: result };
  },
);
