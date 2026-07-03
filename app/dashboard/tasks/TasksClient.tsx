"use client";

import { useState } from "react";
import Link from "next/link";
import { deleteTask, updateTaskStatus } from "@/app/features/tasks/actions";

interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string | null;
}

interface Task {
  id: string;
  title: string;
  description?: string | null;
  status: string;
  priority: string;
  due_date?: Date | null;
  created_at: Date;
  updated_at: Date;
  assignee_id?: string | null;
  assignee?: User | null;
}

interface TasksClientProps {
  initialTasks: Task[];
}

export default function TasksClient({ initialTasks }: TasksClientProps) {
  const [loadingTaskId, setLoadingTaskId] = useState<string | null>(null);

  const handleUpdateStatus = async (
    id: string,
    newStatus: "TODO" | "IN_PROGRESS" | "DONE",
  ) => {
    setLoadingTaskId(id);
    await updateTaskStatus(id, newStatus);
    setLoadingTaskId(null);
  };

  const handleDeleteTask = async (id: string) => {
    if (confirm("Are you sure you want to delete this task?")) {
      setLoadingTaskId(id);
      await deleteTask(id);
      setLoadingTaskId(null);
    }
  };

  const getInitials = (name: string) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  const todoTasks = initialTasks.filter((t) => t.status === "TODO");
  const progressTasks = initialTasks.filter((t) => t.status === "IN_PROGRESS");
  const doneTasks = initialTasks.filter((t) => t.status === "DONE");

  return (
    <div className="tasks-container">
      <div
        className="dashboard-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 15,
        }}
      >
        <div>
          <h1>Tasks</h1>
          <p>
            Create, assign, and manage the progress of tasks in your project.
          </p>
        </div>
        <Link href="/dashboard/tasks/create" className="btn-primary">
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
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add new task
        </Link>
      </div>

      {/* Kanban Board */}
      <div className="tasks-board">
        {/* Column TODO */}
        <div className="board-column col-todo">
          <div className="column-header">
            <span className="column-title">TO DO</span>
            <span className="column-count">{todoTasks.length}</span>
          </div>
          <div className="column-content">
            {todoTasks.map((task) => (
              <div key={task.id} className="task-card">
                {loadingTaskId === task.id && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(0,0,0,0.5)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 10,
                    }}
                  >
                    <span className="btn-spinner" />
                  </div>
                )}
                <div className="task-card-header">
                  <span className="task-title">{task.title}</span>
                  <span
                    className={`badge badge-${task.priority.toLowerCase()}`}
                  >
                    {task.priority === "LOW"
                      ? "Low"
                      : task.priority === "HIGH"
                        ? "High"
                        : "Medium"}
                  </span>
                </div>
                {task.description && (
                  <p className="task-desc">{task.description}</p>
                )}

                {task.due_date && (
                  <div className="task-date">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span>
                      {new Date(task.due_date).toLocaleDateString("en-US")}
                    </span>
                  </div>
                )}

                <div className="task-card-footer">
                  <div className="task-assignee">
                    {task.assignee ? (
                      <>
                        {task.assignee.avatar_url ? (
                          <img
                            src={task.assignee.avatar_url}
                            alt={task.assignee.full_name}
                            className="avatar-mini"
                          />
                        ) : (
                          <div className="avatar-mini">
                            {getInitials(
                              task.assignee.full_name || task.assignee.email,
                            )}
                          </div>
                        )}
                        <span
                          className="assignee-name"
                          title={task.assignee.full_name}
                        >
                          {task.assignee.full_name}
                        </span>
                      </>
                    ) : (
                      <span
                        style={{
                          fontStyle: "italic",
                          color: "var(--text-muted)",
                        }}
                      >
                        Unassigned
                      </span>
                    )}
                  </div>

                  <div className="task-actions">
                    <button
                      className="btn-icon-action"
                      title="Move to In Progress"
                      onClick={() => handleUpdateStatus(task.id, "IN_PROGRESS")}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                    <button
                      className="btn-icon-action delete"
                      title="Delete task"
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {todoTasks.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  color: "var(--text-muted)",
                  fontSize: "0.8rem",
                  padding: "30px 10px",
                  border: "1px dashed rgba(255,255,255,0.06)",
                  borderRadius: "var(--radius)",
                }}
              >
                No tasks found
              </div>
            )}
          </div>
        </div>

        {/* Column IN PROGRESS */}
        <div className="board-column col-progress">
          <div className="column-header">
            <span className="column-title">IN PROGRESS</span>
            <span className="column-count">{progressTasks.length}</span>
          </div>
          <div className="column-content">
            {progressTasks.map((task) => (
              <div key={task.id} className="task-card">
                {loadingTaskId === task.id && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(0,0,0,0.5)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 10,
                    }}
                  >
                    <span className="btn-spinner" />
                  </div>
                )}
                <div className="task-card-header">
                  <span className="task-title">{task.title}</span>
                  <span
                    className={`badge badge-${task.priority.toLowerCase()}`}
                  >
                    {task.priority === "LOW"
                      ? "Low"
                      : task.priority === "HIGH"
                        ? "High"
                        : "Medium"}
                  </span>
                </div>
                {task.description && (
                  <p className="task-desc">{task.description}</p>
                )}

                {task.due_date && (
                  <div className="task-date">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span>
                      {new Date(task.due_date).toLocaleDateString("en-US")}
                    </span>
                  </div>
                )}

                <div className="task-card-footer">
                  <div className="task-assignee">
                    {task.assignee ? (
                      <>
                        {task.assignee.avatar_url ? (
                          <img
                            src={task.assignee.avatar_url}
                            alt={task.assignee.full_name}
                            className="avatar-mini"
                          />
                        ) : (
                          <div className="avatar-mini">
                            {getInitials(
                              task.assignee.full_name || task.assignee.email,
                            )}
                          </div>
                        )}
                        <span
                          className="assignee-name"
                          title={task.assignee.full_name}
                        >
                          {task.assignee.full_name}
                        </span>
                      </>
                    ) : (
                      <span
                        style={{
                          fontStyle: "italic",
                          color: "var(--text-muted)",
                        }}
                      >
                        Unassigned
                      </span>
                    )}
                  </div>

                  <div className="task-actions">
                    <button
                      className="btn-icon-action"
                      title="Move to Todo"
                      onClick={() => handleUpdateStatus(task.id, "TODO")}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <button
                      className="btn-icon-action"
                      title="Complete task"
                      onClick={() => handleUpdateStatus(task.id, "DONE")}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </button>
                    <button
                      className="btn-icon-action delete"
                      title="Delete task"
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {progressTasks.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  color: "var(--text-muted)",
                  fontSize: "0.8rem",
                  padding: "30px 10px",
                  border: "1px dashed rgba(255,255,255,0.06)",
                  borderRadius: "var(--radius)",
                }}
              >
                No tasks found
              </div>
            )}
          </div>
        </div>

        {/* Column DONE */}
        <div className="board-column col-done">
          <div className="column-header">
            <span className="column-title">DONE</span>
            <span className="column-count">{doneTasks.length}</span>
          </div>
          <div className="column-content">
            {doneTasks.map((task) => (
              <div key={task.id} className="task-card" style={{ opacity: 0.8 }}>
                {loadingTaskId === task.id && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(0,0,0,0.5)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 10,
                    }}
                  >
                    <span className="btn-spinner" />
                  </div>
                )}
                <div className="task-card-header">
                  <span
                    className="task-title"
                    style={{
                      textDecoration: "line-through",
                      color: "var(--text-dim)",
                    }}
                  >
                    {task.title}
                  </span>
                  <span
                    className={`badge badge-${task.priority.toLowerCase()}`}
                  >
                    {task.priority === "LOW"
                      ? "Low"
                      : task.priority === "HIGH"
                        ? "High"
                        : "Medium"}
                  </span>
                </div>
                {task.description && (
                  <p className="task-desc">{task.description}</p>
                )}

                {task.due_date && (
                  <div className="task-date">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span>
                      {new Date(task.due_date).toLocaleDateString("en-US")}
                    </span>
                  </div>
                )}

                <div className="task-card-footer">
                  <div className="task-assignee">
                    {task.assignee ? (
                      <>
                        {task.assignee.avatar_url ? (
                          <img
                            src={task.assignee.avatar_url}
                            alt={task.assignee.full_name}
                            className="avatar-mini"
                          />
                        ) : (
                          <div className="avatar-mini">
                            {getInitials(
                              task.assignee.full_name || task.assignee.email,
                            )}
                          </div>
                        )}
                        <span
                          className="assignee-name"
                          title={task.assignee.full_name}
                        >
                          {task.assignee.full_name}
                        </span>
                      </>
                    ) : (
                      <span
                        style={{
                          fontStyle: "italic",
                          color: "var(--text-muted)",
                        }}
                      >
                        Unassigned
                      </span>
                    )}
                  </div>

                  <div className="task-actions">
                    <button
                      className="btn-icon-action"
                      title="Move to In Progress"
                      onClick={() => handleUpdateStatus(task.id, "IN_PROGRESS")}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <button
                      className="btn-icon-action delete"
                      title="Delete task"
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {doneTasks.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  color: "var(--text-muted)",
                  fontSize: "0.8rem",
                  padding: "30px 10px",
                  border: "1px dashed rgba(255,255,255,0.06)",
                  borderRadius: "var(--radius)",
                }}
              >
                No tasks found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
