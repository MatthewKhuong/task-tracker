"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state";
import z from "zod";

const taskSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }).max(100),
  description: z.string().max(500).optional(),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  due_date: z
    .string()
    .optional()
    .transform((val) => (val ? new Date(val) : null)),
  assignee_id: z
    .string()
    .optional()
    .transform((val) => (val ? val : null)),
  attachment: z.file().max(1),
});

export async function createTask(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  try {
    const rawData = {
      title: formData.get("title"),
      description: formData.get("description") || undefined,
      status: formData.get("status"),
      priority: formData.get("priority"),
      due_date: formData.get("due_date") || undefined,
      assignee_id: formData.get("assignee_id") || undefined,
      attachment: formData.get("attachment") || undefined,
    };

    const parsed = taskSchema.parse(rawData);

    await prisma.tasks.create({
      data: {
        title: parsed.title,
        description: parsed.description,
        status: parsed.status,
        priority: parsed.priority,
        due_date: parsed.due_date,
        assignee_id: parsed.assignee_id,
      },
    });

    revalidatePath("/dashboard/tasks");
    return toActionState("SUCCESS", "Task created successfully!");
  } catch (error) {
    return fromErrorToActionState(error, formData);
  }
}

export async function deleteTask(id: string) {
  try {
    await prisma.tasks.delete({
      where: { id },
    });
    revalidatePath("/dashboard/tasks");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete task:", error);
    return { success: false, error: "Failed to delete task" };
  }
}

export async function updateTaskStatus(
  id: string,
  status: "TODO" | "IN_PROGRESS" | "DONE",
) {
  try {
    await prisma.tasks.update({
      where: { id },
      data: { status },
    });
    revalidatePath("/dashboard/tasks");
    return { success: true };
  } catch (error) {
    console.error("Failed to update status:", error);
    return { success: false, error: "Failed to update task status" };
  }
}

export async function getTaskByEmail(email: string) {
  try {
    const tasks = await prisma.tasks.findMany({
      where: { assignee: { email } },
    });
    return { success: true, result: tasks };
  } catch (error) {
    console.error("Failed to update status:", error);
    return { success: false, error: "Something went wrong" };
  }
}
