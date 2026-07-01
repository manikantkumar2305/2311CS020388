import { Alert, Stack } from "@mui/material";
import { NotificationCard } from "./NotificationCard";

export function NotificationList({ notifications }) {
  if (notifications.length === 0) {
    return <Alert severity="info">No notifications found for this filter.</Alert>;
  }

  return (
    <Stack spacing={1.5}>
      {notifications.map((notification) => (
        <NotificationCard key={notification.id} notification={notification} />
      ))}
    </Stack>
  );
}
