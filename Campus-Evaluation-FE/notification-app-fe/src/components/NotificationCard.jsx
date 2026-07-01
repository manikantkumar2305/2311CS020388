import {
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import WorkOutlineIcon from "@mui/icons-material/Work";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { getPriorityLabel } from "../utils/priority";

const typeIcons = {
  Placement: WorkOutlineIcon,
  Result: AssessmentOutlinedIcon,
  Event: EventAvailableOutlinedIcon,
};

const typeColors = {
  Placement: "primary",
  Result: "success",
  Event: "secondary",
};

function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function NotificationCard({ notification }) {
  const Icon = typeIcons[notification.notification_type] || EventAvailableOutlinedIcon;

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <Icon color={typeColors[notification.notification_type] || "action"} />

          <Stack spacing={1} flex={1} minWidth={0}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1}
              alignItems={{ xs: "flex-start", sm: "center" }}
              justifyContent="space-between"
            >
              <Typography variant="subtitle1" fontWeight={700}>
                {notification.title}
              </Typography>

              <Stack direction="row" spacing={0.75} flexWrap="wrap">
                <Chip
                  label={getPriorityLabel(notification.notification_type)}
                  size="small"
                  variant="outlined"
                />
                <Chip
                  label={notification.notification_type}
                  size="small"
                  color={typeColors[notification.notification_type] || "default"}
                />
              </Stack>
            </Stack>

            <Typography variant="body2" color="text.secondary">
              {notification.message}
            </Typography>

            <Stack direction="row" spacing={1} alignItems="center">
              {!notification.read && (
                <FiberManualRecordIcon color="primary" sx={{ fontSize: 10 }} />
              )}
              <Typography variant="caption" color="text.secondary">
                {formatDate(notification.created_at)}
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
