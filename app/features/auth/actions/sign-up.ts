"use server";

import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { inngest } from "@/lib/inngest";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import z from "zod";

const signUpSchema = z
  .object({
    email: z
      .string()
      .min(1, { message: "Email is required" })
      .max(191, { message: "Email must be max 191 characters" })
      .email(),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters" })
      .max(20, { message: "Password must be max 20 characters" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const signUp = async (
  _actionState: ActionState,
  formData: FormData,
): Promise<ActionState> => {
  try {
    const { email, password } = signUpSchema.parse(
      Object.fromEntries(formData),
    );

    // Check if email is existing or not
    const user = await prisma.users.findUnique({ where: { email } });
    if (user) {
      return toActionState(
        "ERROR",
        "Email already exists, please use another email",
        formData,
      );
    }
    const salt = await bcrypt.genSalt(10);
    const passwordHashed = await bcrypt.hash(password, salt);
    const verificationCode = Math.random().toString(36).substring(2, 8);

    // delete all before invitations
    await prisma.signup_verifications.deleteMany({
      where: { email, is_verified: false },
    });

    await prisma.signup_verifications.create({
      data: {
        email,
        password_hash: passwordHashed,
        verification_code: verificationCode,
      },
    });

    await inngest.send({
      name: "app/auth.sign-up-verification",
      data: {
        email,
        verificationCode,
      },
    });
  } catch (error) {
    console.log({ error });
    return fromErrorToActionState(error, formData);
  }

  redirect(`/auth/verify-email?email=${formData.get("email")}`);
};
