// ORYX AI — Cloudflare Worker backend
// The OpenRouter key is stored as a Cloudflare Worker Secret, never in the browser.

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store'
};

function jsonError(message, status = 400) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: JSON_HEADERS
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/chat') {
      if (request.method !== 'POST') {
        return jsonError('Method not allowed.', 405);
      }
      if (!env.OPENROUTER_API_KEY) {
        return jsonError('ORYX backend is missing its OPENROUTER_API_KEY secret.', 503);
      }

      const contentLength = Number(request.headers.get('content-length') || 0);
      if (contentLength > 12 * 1024 * 1024) {
        return jsonError('Request is too large.', 413);
      }

      let payload;
      try {
        payload = await request.json();
      } catch {
        return jsonError('Invalid JSON request.');
      }

      if (!payload || !Array.isArray(payload.messages)) {
        return jsonError('A messages array is required.');
      }
      if (payload.messages.length > 100) {
        return jsonError('Too many messages in one request.', 400);
      }

      try {
        const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'X-Title': 'ORYX AI'
          },
          body: JSON.stringify({
            model: typeof payload.model === 'string' ? payload.model : 'openrouter/free',
            messages: payload.messages,
            max_tokens: 4096,
            stream: true
          })
        });

        if (!upstream.ok) {
          const detail = await upstream.text();
          return jsonError(`OpenRouter error (${upstream.status}): ${detail.slice(0, 1500)}`, upstream.status);
        }

        // Pass the upstream event stream straight through to the ORYX frontend.
        return new Response(upstream.body, {
          status: 200,
          headers: {
            'Content-Type': 'text/event-stream; charset=utf-8',
            'Cache-Control': 'no-cache, no-transform',
            'X-Accel-Buffering': 'no'
          }
        });
      } catch {
        return jsonError('Could not reach OpenRouter. Please try again.', 502);
      }
    }

    // Serve the original ORYX frontend from Cloudflare static assets.
    return env.ASSETS.fetch(request);
  }
};
