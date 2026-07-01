import { getAccessToken } from "./auth";

const LOG_API_URL =
  import.meta.env.VITE_LOG_API_URL ||
  "http://4.224.186.213/evaluation-service/logs";

const allowedStacks = new Set(["frontend"]);
const allowedLevels = new Set(["debug", "info", "warn", "error", "fatal"]);
const allowedPackages = new Set([
  "api",
  "component",
  "hook",
  "page",
  "state",
  "utils",
]);

export async function Log(stack, level, pkg, message) {
  const payload = {
    stack: allowedStacks.has(stack) ? stack : "frontend",
    level: allowedLevels.has(level) ? level : "info",
    package: allowedPackages.has(pkg) ? pkg : "component",
    message: String(message || "Frontend log event"),
  };

  try {
    const token = await getAccessToken();

    if (!token) {
      console.info("[log skipped]", payload);
      return null;
    }

    const response = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Log API returned ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to send log", error);
    return null;
  }
}
