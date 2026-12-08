ORYX AI — OpenRouter backend edition

The original ORYX branding and interface are preserved. The browser no longer asks for an API key. Chat requests go to the included backend at /api/chat, and the backend forwards them to OpenRouter using a server-side secret.

RUN LOCALLY
1. Install Node.js 18 or newer.
2. In this project folder, set the environment variable OPENROUTER_API_KEY to your OpenRouter key.
   macOS/Linux: export OPENROUTER_API_KEY="your_key"
   Windows PowerShell: $env:OPENROUTER_API_KEY="your_key"
3. Run: npm start
4. Open http://localhost:3000

HOST ONLINE
Deploy this whole project to a Node.js hosting service (not as a static-only site). Configure the environment variable OPENROUTER_API_KEY in the host's server-side Environment Variables / Secrets settings. Set the start command to `npm start`. Then open the URL supplied by the host.

IMPORTANT SECURITY NOTES
- Do NOT paste the real API key into index.html, a public ZIP, GitHub, or any browser-side setting.
- The real key is intentionally NOT included in this ZIP. Add it privately as a server environment variable on your host.
- Rotate/revoke any API key that was previously exposed in a public website or source archive.
- For a public site, add authentication and rate limiting before sharing it widely; otherwise other visitors may use your server's API quota.
- OpenRouter free models have availability, rate, and context limits. A backend removes the need to enter a key in the browser; it does not make API usage unlimited.
