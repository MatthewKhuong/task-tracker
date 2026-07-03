"use server";

import z from "zod";
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { resend } from "@/lib/resend";

const verifyCodeSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .max(191, { message: "Email must be max 191 characters" })
    .email(),
  verifyCode: z
    .string({ message: "Verify code is required 12" })
    .min(1, { message: "Verify code is required" }),
});

export const verifyEmail = async (
  _actionState: ActionState,
  formData: FormData,
) => {
  try {
    const { email, verifyCode } = verifyCodeSchema.parse(
      Object.fromEntries(formData),
    );
    const invitation = await prisma.signup_verifications.findFirst({
      where: { email, verification_code: verifyCode },
    });

    if (!invitation) {
      return toActionState(
        "ERROR",
        "Incorrect verification code, please try again",
        formData,
      );
    }

    // update this account to verified status
    await prisma.signup_verifications.update({
      where: { id: invitation.id },
      data: { is_verified: true },
    });

    await prisma.users.create({
      data: {
        email,
        password_hash: invitation.password_hash,
        full_name: email.split("@")[0],
      },
    });
  } catch (error) {
    return fromErrorToActionState(error, formData);
  }

  redirect("/auth/sign-in");
};
