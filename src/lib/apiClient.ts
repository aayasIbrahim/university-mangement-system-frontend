import { ofetch } from "ofetch";

// Always call the API through this app's own origin. `next.config.ts` rewrites
// /api/v1/* to the Express API, so the auth cookies stay first-party and work
// on mobile browsers (which block third-party cookies).
const BASE_URL = "/api/v1";

const apiClient = ofetch.create({
  baseURL: BASE_URL,
  credentials: "include",
});

export default apiClient;
