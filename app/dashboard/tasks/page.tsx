import { prisma } from '@/lib/prisma';
import TasksClient from './TasksClient';

export const dynamic = 'force-dynamic';

export default async function TasksPage() {
  const tasksList = await prisma.tasks.findMany({
    include: {
      assignee: {
        select: {
          id: true,
          email: true,
          full_name: true,
          avatar_url: true,
        },
      },
    },
    orderBy: {
      created_at: 'desc',
    },
  });

  return <TasksClient initialTasks={tasksList} />;
}
