import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { decrypt, deleteSession } from '@/lib/session';
import { prisma } from '@/lib/prisma';
import Sidebar from '@/components/Sidebar';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('session')?.value;
  const payload = sessionCookie ? await decrypt(sessionCookie) : null;

  if (!payload?.userId) {
    redirect('/auth/sign-in');
  }

  const user = await prisma.users.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      email: true,
      full_name: true,
      avatar_url: true,
    },
  });

  if (!user) {
    await deleteSession();
    redirect('/auth/sign-in');
  }

  return (
    <div className="dashboard-layout">
      <Sidebar user={user} />
      <main className="dashboard-content">
        {children}
      </main>
    </div>
  );
}
