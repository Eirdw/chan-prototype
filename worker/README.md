# Connecting CHAN to a real AI

GitHub Pages can only host static files, and an AI key must never be put in public code. So CHAN uses a small free **Cloudflare Worker**. It keeps the key secret, adds CHAN's instructions (Guided/Open mode and explanation level) and passes the chat to **Google Gemini**.

```
Browser (GitHub Pages) ──► Cloudflare Worker (holds the secret key) ──► Google Gemini
```

If the Worker is not set up, or the AI is unavailable, CHAN falls back to its pre-set replies, so the prototype always works.

## Setup (about 10 minutes, free)

1. **Get a free Gemini API key.** Go to [aistudio.google.com](https://aistudio.google.com), sign in with a Google account and choose **Get API key → Create API key**. Copy it and keep it private.
2. **Create the Worker.** Sign up free at [dash.cloudflare.com](https://dash.cloudflare.com), then go to **Workers & Pages → Create → Create Worker**. Name it `chan-ai` and click **Deploy**.
3. **Paste the code.** Click **Edit code**, replace everything with the contents of [`chan-worker.js`](chan-worker.js), then click **Deploy**.
4. **Add the key as a secret.** Go to the Worker's **Settings → Variables and Secrets → Add**. Set the type to **Secret**, the name to `GEMINI_API_KEY` and the value to your key, then save and deploy.
5. **Connect the website.** Copy the Worker address (for example `https://chan-ai.yourname.workers.dev`). In `index.html`, set:
   ```js
   const CHAN_API = 'https://chan-ai.yourname.workers.dev';
   ```
   Commit the change. GitHub Pages updates in about a minute.

## Notes

- The Worker only accepts requests from `https://eirdw.github.io`, so other sites can't use your key.
- To use a different Gemini model, add a plain variable `MODEL` (for example `gemini-2.5-flash`) in the Worker settings.
- Gemini's free tier has daily limits. That's plenty for a usability study, and CHAN falls back to pre-set replies if a limit is reached.
- Conversations are not stored by CHAN. They are sent to Google's Gemini API to generate replies, so tell participants this in the consent form.
