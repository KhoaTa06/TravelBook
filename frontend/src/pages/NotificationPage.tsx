import React from "react";
import { useNotifications } from "../context/NotificationContext";

function typeClass(type: "info" | "success" | "error" | "warning") {
  if (type === "success") return "border-success-subtle";
  if (type === "warning") return "border-warning-subtle";
  if (type === "error") return "border-danger-subtle";
  return "border-info-subtle";
}

export default function NotificationPage() {
  const { notifications, dismiss } = useNotifications();

  return (
    <div className="page-container container">
      <div className="page-header d-flex align-items-center justify-content-between">
        <div>
          <h2 className="page-title mb-1">Notifications</h2>
          <p className="page-subtitle mb-0">
            {notifications.length} notification{notifications.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {notifications.length === 0 ? (
        <div className="card shadow-sm empty-state">
          <div className="empty-state-icon">🔔</div>
          <p className="mb-0">No notifications yet.</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-2">
          {notifications
            .slice()
            .reverse()
            .map((notification) => (
              <div
                key={notification.id}
                className={`card shadow-sm border-start border-4 ${typeClass(notification.type)}`}
              >
                <div className="d-flex align-items-start justify-content-between gap-2">
                  <div>
                    <h3 className="h6 mb-1">{notification.title}</h3>
                    <p className="mb-0 text-cream">{notification.message}</p>
                  </div>
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => dismiss(notification.id)}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
