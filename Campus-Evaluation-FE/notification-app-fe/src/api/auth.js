const AUTH_API_URL =
  import.meta.env.VITE_AUTH_API_URL ||
  "http://4.224.186.213/evaluation-service/auth";

const authPayload = {
  email: import.meta.env.VITE_AUTH_EMAIL,
  name: import.meta.env.VITE_AUTH_NAME,
  rollNo: import.meta.env.VITE_AUTH_ROLL_NO,
  accessCode: import.meta.env.VITE_AUTH_ACCESS_CODE,
  clientID: import.meta.env.VITE_AUTH_CLIENT_ID,
  clientSecret: import.meta.env.VITE_AUTH_CLIENT_SECRET,
};

let cachedToken = "";
let expiresAt = 0;
let pendingRequest = null;

function hasAuthConfig() {
  return Object.values(authPayload).every(Boolean);
}

function decodeExpiry(token) {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = payload.padEnd(payload.length + ((4 - (payload.length % 4)) % 4), "=");
    const parsed = JSON.parse(atob(padded));
    return Number(parsed.MapClaims?.exp || parsed.exp || 0) * 1000;
  } catch {
    return Date.now() + 10 * 60 * 1000;
  }
}

async function requestAccessToken() {
  if (!hasAuthConfig()) {
    return import.meta.env.VITE_ACCESS_TOKEN || import.meta.env.VITE_LOG_TOKEN || "";
  }

  const response = await fetch(AUTH_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(authPayload),
  });

  if (!response.ok) {
    throw new Error(`Auth API returned ${response.status}`);
  }

  const data = await response.json();

  if (!data.access_token) {
    throw new Error("Auth API did not return access_token");
  }

  cachedToken = data.access_token;
  expiresAt = decodeExpiry(data.access_token);

  return cachedToken;
}

export async function getAccessToken() {
  const oneMinute = 60 * 1000;

  if (cachedToken && Date.now() < expiresAt - oneMinute) {
    return cachedToken;
  }

  if (!pendingRequest) {
    pendingRequest = requestAccessToken().finally(() => {
      pendingRequest = null;
    });
  }

  return pendingRequest;
}
