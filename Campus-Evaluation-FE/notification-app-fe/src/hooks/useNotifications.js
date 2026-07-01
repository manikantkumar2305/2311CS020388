import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";
import { Log } from "../api/logger";

export function useNotifications({ page, limit, filter }) {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await fetchNotifications({
          page,
          limit,
          notificationType: filter,
        });

        if (!isMounted) {
          return;
        }

        setNotifications(data.notifications ?? []);
        setTotal(data.total ?? 0);
        await Log("frontend", "info", "hook", "Notification state updated");
      } catch (fetchError) {
        if (!isMounted) {
          return;
        }

        setError(fetchError.message || "Unable to fetch notifications");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, [page, limit, filter]);

  const totalPages = Math.max(1, Math.ceil(total / limit));
  const unreadCount = notifications.filter((notification) => !notification.read).length;

  return { notifications, total, totalPages, unreadCount, loading, error };
}
