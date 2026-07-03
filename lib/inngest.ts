import { eventType, Inngest, staticSchema } from "inngest";

export type SignUpVerificationEventArgs = {
  email: string;
  verificationCode: string;
};

export const signUpVerificationEvent = eventType("app/auth.sign-up-verification", {
  schema: staticSchema<SignUpVerificationEventArgs>(),
});

export const inngest = new Inngest({
  id: "task-tracker",
  isDev: process.env.NODE_ENV === "development",
});
