# Connecting CHAN to Claude

GitHub Pages can only host static files, and an AI key must never be put in public code. So CHAN uses a small free **Cloudflare Worker**. It keeps the key secret, adds CHAN's instructions (Guided/Open mode and explanation level) and passes the chat to **Claude** through the Anthropic API.

```
Browser (GitHub Pages) ──► Cloudflare Worker (holds the secret key) ──► Claude (Anthropic API)
```

If the Worker is not set up, or the AI is unavailable, CHAN falls back to its pre-set replies, so the prototype always works.

## Setup (about 10 minutes)

1. **Get a Claude API key.** Sign up at [console.anthropic.com](https://console.anthropic.com) and add a small amount of credit under **Billing** (the API is pay-as-you-go). Under **Settings › Limits**, set a low monthly spend limit, then go to **API Keys → Create Key**. Copy the key and keep it private.
2. **Create the Worker.** Sign up free at [dash.cloudflare.com](https://dash.cloudflare.com), then go to **Workers & Pages → Create → Create Worker**. Name it `chan-ai` and click **Deploy**.
3. **Paste the code.** Click **Edit code**, replace everything with the contents of [`chan-worker.js`](chan-worker.js), then click **Deploy**.
4. **Add the key as a secret.** Go to the Worker's **Settings → Variables and Secrets → Add**. Set the type to **Secret**, the name to `ANTHROPIC_API_KEY` and the value to your key, then save and deploy.
5. **Connect the website.** Copy the Worker address (for example `https://chan-ai.yourname.workers.dev`). In `index.html`, set:
   ```js
   const CHAN_API = 'https://chan-ai.yourname.workers.dev';
   ```
   Commit the change. GitHub Pages updates in about a minute.

## Notes

- The default model is **Claude Haiku 4.5**, which is fast and low-cost, well suited to a usability study. To change it, add a plain variable `MODEL` in the Worker settings.
- The Worker only accepts requests from `https://eirdw.github.io`, so other sites can't use your key.
- Replies are capped at about 700 tokens and only the last 20 messages are sent, which keeps costs small.
- **Free alternative:** set a `GEMINI_API_KEY` secret instead (free key from [aistudio.google.com](https://aistudio.google.com)) and the Worker uses Google Gemini.
- CHAN stores nothing. Messages are sent to the AI provider only to generate replies, so tell participants this in the consent form.
