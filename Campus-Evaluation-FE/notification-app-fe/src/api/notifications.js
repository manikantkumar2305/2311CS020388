import { getAccessToken } from "./auth";
import { Log } from "./logger";
import { sortByNotificationPriority } from "../utils/priority";

const NOTIFICATIONS_API_URL =
  import.meta.env.VITE_NOTIFICATIONS_API_URL ||
  "http://4.224.186.213/evaluation-service/notifications";

function normalizeNotification(item, index) {
  const type = item.Type || item.type || item.notification_type || "Event";
  const message = item.Message || item.message || item.description || "";
  const timestamp = item.Timestamp || item.timestamp || item.created_at || item.createdAt;

  return {
    id: item.ID || item.id || item._id || `notification-${index}`,
    title: `${type} notification`,
    message,
    notification_type: type,
    read: Boolean(item.read ?? item.isRead ?? false),
    created_at: timestamp || new Date().toISOString(),
  };
}

function applyClientFilters(notifications, { page, limit, notificationType }) {
  const filtered =
    notificationType && notificationType !== "All"
      ? notifications.filter((item) => item.notification_type === notificationType)
      : notifications;

  const sorted = sortByNotificationPriority(filtered);
  const start = (page - 1) * limit;

  return {
    notifications: sorted.slice(start, start + limit),
    total: filtered.length,
    page,
    limit,
  };
}

export async function fetchNotifications({
  page = 1,
  limit = 5,
  notificationType = "All",
} = {}) {
  await Log("frontend", "info", "api", "Fetching notifications from evaluation API");

  try {
    const token = await getAccessToken();
    const response = await fetch(NOTIFICATIONS_API_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Notifications API returned ${response.status}`);
    }

    const data = await response.json();
    const rawNotifications = data.notifications || [];
    const notifications = rawNotifications.map(normalizeNotification);

    await Log("frontend", "info", "api", "Notifications fetched successfully");

    return applyClientFilters(notifications, { page, limit, notificationType });
  } catch (error) {
    await Log("frontend", "error", "api", `Failed to fetch notifications: ${error.message}`);
    throw error;
  }
}
