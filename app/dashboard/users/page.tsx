import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function UsersPage() {
  const usersList = await prisma.users.findMany({
    orderBy: {
      created_at: 'desc',
    },
  });

  const getInitials = (name: string) => {
    if (!name) return 'U';
    return name.charAt(0).toUpperCase();
  };

  return (
    <div className="users-page">
      <div className="dashboard-header">
        <h1>Members</h1>
        <p>List of all members in the Task Tracker system.</p>
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Email</th>
              <th>Joined Date</th>
            </tr>
          </thead>
          <tbody>
            {usersList.map((user) => (
              <tr key={user.id}>
                <td className="user-cell">
                  {user.avatar_url ? (
                    <img src={user.avatar_url} alt={user.full_name} className="avatar" />
                  ) : (
                    <div className="avatar">
                      {getInitials(user.full_name || user.email)}
                    </div>
                  )}
                  <span className="user-name">{user.full_name || 'Not updated'}</span>
                </td>
                <td>{user.email}</td>
                <td>
                  {new Date(user.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </td>
              </tr>
            ))}
            {usersList.length === 0 && (
              <tr>
                <td colSpan={3} style={{ textAlign: 'center', color: 'var(--text-dim)', padding: 30 }}>
                  No members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
