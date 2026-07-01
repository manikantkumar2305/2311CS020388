# Notification System Design

## Overview

The frontend is organized around a simple data flow:

Page -> Hook -> API layer -> Logger/API

The page owns UI controls such as filter and pagination. The custom hook owns loading, error, notification, total, and unread state. API files keep network logic separate from React components.

## Priority Rule

Notifications are sorted by type priority first:

1. Placement
2. Result
3. Event

If two notifications have the same type, the newer notification appears first. This logic is kept in `src/utils/priority.js` so it can be reused and tested without depending on the UI.

## Logging

The reusable `Log(stack, level, package, message)` function is implemented in `src/api/logger.js`. It sends frontend logs to the evaluation logging endpoint when `VITE_LOG_TOKEN` is configured. If no token is present, it prints the log payload in the browser console so local development does not break.

Important actions logged by the app include:

- Fetching notifications
- Successful API responses
- API failures
- Filter changes
- Page changes
- Hook state updates

## API Configuration

The app reads API configuration from Vite environment variables:

- `VITE_LOG_API_URL`
- `VITE_LOG_TOKEN`
- `VITE_NOTIFICATIONS_API_URL`
- `VITE_NOTIFICATIONS_TOKEN`

If `VITE_NOTIFICATIONS_API_URL` is not set, the app uses demo notifications so the UI can still be verified locally.
