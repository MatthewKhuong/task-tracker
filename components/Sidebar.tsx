'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string | null;
}

interface SidebarProps {
  user: User;
}

export default function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname();

  const getInitials = (name: string) => {
    if (!name) return 'U';
    return name.charAt(0).toUpperCase();
  };

  return (
    <aside className="sidebar">
      {/* Brand Logo */}
      <div className="sidebar-brand">
        <Link href="/dashboard">
          Task Tracker
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-nav">
        <Link
          href="/dashboard/users"
          className={`sidebar-link ${pathname === '/dashboard/users' ? 'active' : ''}`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <span>Members</span>
        </Link>

        <Link
          href="/dashboard/tasks"
          className={`sidebar-link ${pathname === '/dashboard/tasks' ? 'active' : ''}`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          <span>Tasks</span>
        </Link>
      </nav>

      {/* Footer / User Profile */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          {user.avatar_url ? (
            <img src={user.avatar_url} alt={user.full_name} className="avatar" />
          ) : (
            <div className="avatar">
              {getInitials(user.full_name || user.email)}
            </div>
          )}
          <div className="user-info">
            <span className="user-name" title={user.full_name}>
              {user.full_name || 'User'}
            </span>
            <span className="user-email" title={user.email}>
              {user.email}
            </span>
          </div>
        </div>

        <Link href="/api/auth/signout" className="btn-signout">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Sign Out</span>
        </Link>
      </div>
    </aside>
  );
}
