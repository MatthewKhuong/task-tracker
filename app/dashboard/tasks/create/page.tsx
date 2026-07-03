'use client';

import { useActionState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { createTask } from '@/app/features/tasks/actions';
import { getAllUsers } from '@/app/features/users/actions';
import { ActionState, EMPTY_ACTION_STATE } from '@/components/form/utils/to-action-state';

interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string | null;
}

export default function TaskCreationPage() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  // Fetch users via TanStack Query and Server Action
  const { data: users = [], isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await getAllUsers();
      if (!res.success) {
        throw new Error(res.message || 'Failed to load members list');
      }
      return res.result || [];
    },
  });

  // Action state with router redirection on success
  const [state, formAction, isPending] = useActionState(async (prevState: ActionState, formData: FormData) => {
    const res = await createTask(prevState, formData);
    if (res.status === 'SUCCESS') {
      router.push('/dashboard/tasks');
    }
    return res;
  }, EMPTY_ACTION_STATE);

  return (
    <div className="tasks-container">
      <div
        className="dashboard-header"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 15,
        }}
      >
        <div>
          <h1>Create New Task</h1>
          <p>Create, assign, and manage the progress of tasks in your project.</p>
        </div>
        <Link href="/dashboard/tasks" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to list
        </Link>
      </div>

      <div className="form-panel">
        {state.status === 'ERROR' && state.message && (
          <div className="login-error" style={{ marginBottom: 20 }}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                clipRule="evenodd"
              />
            </svg>
            <span>{state.message}</span>
          </div>
        )}

        <form ref={formRef} action={formAction}>
          <div className="form-grid">
            <div className="form-group form-col-full">
              <label htmlFor="title">Task Title *</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Design Dashboard UI"
                required
              />
            </div>

            <div className="form-group form-col-full">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                placeholder="Enter task details..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="status">Initial Status</label>
              <select id="status" name="status" defaultValue="TODO">
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="priority">Priority</label>
              <select id="priority" name="priority" defaultValue="MEDIUM">
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="assignee_id">Assignee</label>
              {isLoading ? (
                <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Loading members list...</div>
              ) : error ? (
                <div style={{ fontSize: '0.85rem', color: 'var(--error)' }}>Failed to load members.</div>
              ) : (
                <select id="assignee_id" name="assignee_id" defaultValue="">
                  <option value="">-- Unassigned --</option>
                  {users.map((user: User) => (
                    <option key={user.id} value={user.id}>
                      {user.full_name} ({user.email})
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="due_date">Due Date</label>
              <input id="due_date" name="due_date" type="date" />
            </div>

            <div className="form-group form-col-full">
              <label htmlFor="attachment">Attachment</label>
              <input id="attachment" name="attachment" type="file" />
            </div>
          </div>

          <div className="form-actions">
            <Link href="/dashboard/tasks" className="btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn-primary" disabled={isPending}>
              {isPending ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
