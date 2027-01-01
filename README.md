# Niko — AI emotional-support website

A mobile-friendly chat website with a small Node.js backend. Visitors use an ordinary browser; they do not need Claude or an AI app installed.

## Important: this is a starter project, not a hosted live service yet

To make AI replies work, the site owner must configure an API key on the **server** and deploy the project. Never put an API key in `public/app.js`, HTML, or any browser code. API usage may cost money.

## Run it on a computer

1. Install Node.js (LTS) from https://nodejs.org/.
2. Extract this ZIP and open a terminal in the `niko-ai-website` folder.
3. Run `npm install`.
4. Copy `.env.example` to a new file named `.env`.
5. Put your API key in `.env` after `OPENAI_API_KEY=`. Keep `.env private; never upload it or share screenshots of it.
6. Run `npm start`.
7. Open http://localhost:3000 in your browser.

If you're under 18, ask a parent/guardian or another trusted adult to help with API-account setup, billing, and deployment. Check the provider's current age and account requirements. Do not use someone else's API key without permission.

## Public deployment

Deploy the Node.js project to a host that supports server-side Node apps (for example, Render or Railway). Add `OPENAI_API_KEY` and optionally `OPENAI_MODEL` as private environment variables in the host's dashboard. Do not commit `.env`. A static-only host cannot run `server.js` by itself.

## Before sharing it publicly

- Add a privacy policy explaining what is sent to the AI provider, whether chats are stored, and how users can request deletion.
- This starter does not save chat history to a database; the current conversation is held in the visitor's browser memory and sent to the API for replies.
- Add rate limiting, abuse protection, monitoring, and a clear way to report problems before opening it to the public.
- Do not market Niko as therapy or a crisis service. Make clear it is AI and can make mistakes.
- Have a qualified adult review the safety wording and local support information before launch.

## Files

- `public/index.html` — page structure
- `public/style.css` — appearance
- `public/app.js` — browser chat behavior
- `server.js` — secure server-side AI request
