"use server";

import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { createSession } from "@/lib/session";
import { redirect } from "next/navigation";
import z from "zod";

const signInSchema = z.object({
  email: z.string().min(1, { message: "Email is required" }).max(191).email(),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }).max(191),
});

export async function signIn(
  _actionState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    const { email, password } = signInSchema.parse(Object.fromEntries(formData));

    const user = await prisma.users.findUnique({
      where: { email },
    });

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return toActionState("ERROR", "Invalid email or password", formData);
    }

    await createSession(user.id);
  } catch (error) {
    return fromErrorToActionState(error, formData);
  }

  // Redirect sau khi login thành công (phải gọi ngoài block try/catch)
  redirect("/dashboard");
}
