import { useState } from "react";
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationFilter } from "../components/NotificationFilter";
import { NotificationList } from "../components/NotificationList";
import { useNotifications } from "../hooks/useNotifications";
import { Log } from "../api/logger";

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const limit = 5;

  const { notifications, total, totalPages, unreadCount, loading, error } =
    useNotifications({ page, limit, filter });

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setPage(1);
    Log("frontend", "info", "page", `Notification filter changed to ${newFilter}`);
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
    Log("frontend", "info", "page", `Notification page changed to ${newPage}`);
  };

  return (
    <Box sx={{ maxWidth: 820, mx: "auto", px: 2, py: 4 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "flex-start", sm: "center" }}
        justifyContent="space-between"
        spacing={2}
        mb={3}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Badge badgeContent={unreadCount} color="primary" max={99}>
            <NotificationsIcon sx={{ fontSize: 30 }} />
          </Badge>
          <Box>
            <Typography variant="h5" fontWeight={700}>
              Notifications
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {total} total notifications sorted by priority
            </Typography>
          </Box>
        </Stack>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ marginBottom: 3 }}>
        <NotificationFilter value={filter} onChange={handleFilterChange} />
      </Box>

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">Failed to load notifications: {error}</Alert>
      )}

      {!loading && !error && <NotificationList notifications={notifications} />}

      {!loading && !error && totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
}
