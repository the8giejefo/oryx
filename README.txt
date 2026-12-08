ORYX AI — CLOUDFLARE WORKERS EDITION

This package keeps the original ORYX interface and serves it from Cloudflare Workers Static Assets. The /api/chat endpoint forwards requests to OpenRouter. The OpenRouter key is a Cloudflare Worker Secret and is never placed in the frontend or repository.

DEPLOY WITH CLOUDFLARE DASHBOARD + GITHUB
1. Upload the contents of this folder to your existing private GitHub repository (replace the old Render files). Keep the folder structure: public/index.html, src/index.js, wrangler.jsonc, package.json.
2. Sign in to Cloudflare and open Workers & Pages: https://dash.cloudflare.com/.
3. Choose Workers & Pages > Create application > Workers > Connect to Git (wording may vary).
4. Connect GitHub and select your private oryx-ai repository. If asked for build settings, use the repository root as the root directory and `npm install` as the build command; use `npx wrangler deploy` as the deploy command. If Cloudflare detects the Wrangler configuration and fills settings automatically, keep the detected settings.
5. Deploy. Cloudflare will give the Worker a workers.dev address.
6. In Cloudflare, open Workers & Pages > select `oryx-ai` > Settings > Variables and Secrets > Add.
7. Set Type to Secret, name to OPENROUTER_API_KEY, and value to your NEW OpenRouter key. Save and deploy the updated Worker.
8. Open the workers.dev address and test a chat.

IMPORTANT
- Do not put the real API key in GitHub, index.html, wrangler.jsonc, or this ZIP.
- The API key previously pasted into chat should be revoked. Create a fresh key and add it only as a Cloudflare Secret.
- This package uses `openrouter/free` by default, but free models still have availability, rate, context, and provider limits.
- Cloudflare's free plan has platform limits. Check current limits before publishing broadly.
- Anyone who can access a public ORYX chat page may be able to use its backend quota. Before sharing publicly, add access controls and abuse/rate protections.
