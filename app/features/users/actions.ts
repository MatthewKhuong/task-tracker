"use server";

import { prisma } from "@/lib/prisma";

export async function getAllUsers() {
  try {
    const users = await prisma.users.findMany();
    return { success: true, result: users };
  } catch (error) {
    return { success: false, message: "Can't get user list" };
  }
}
