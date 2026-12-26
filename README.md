# Renaatus website

## Local development

1. Install Node.js 22 or later.
2. Copy `.env.example` to `.env`.
3. Add your OpenAI API key to `.env`:

   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   OPENAI_MODEL=gpt-4o-mini
   PORT=3001
   ```

4. Install packages and start the website + API:

   ```bash
   npm ci
   npm run dev
   ```

The website runs on the Vite development URL and the Express API runs on port 3001. The OpenAI key is read only by the server; never put it in a `VITE_` variable or React component.

## Chatbot behaviour

- The assistant keeps recent messages in the current conversation so follow-up questions have context.
- The refresh icon starts a new conversation and clears the current chat.
- Starting a new conversation aborts an in-flight request so an old answer cannot appear in the new chat.
- OpenAI API keys do not use OAuth refresh tokens. The refresh icon is a conversation reset, not a credential refresh.

## Deployment

The chatbot API requires a server runtime. GitHub Pages only hosts static files and cannot run `server.js` or `/api/chat`.

For a single-domain Vercel deployment, add `OPENAI_API_KEY` and `OPENAI_MODEL` in Vercel Project Settings → Environment Variables. The included `api/chat.js` is the serverless chatbot endpoint.

If the frontend remains on GitHub Pages, deploy the API separately (for example, to Vercel) and set `VITE_API_BASE_URL` to the API deployment origin when building the frontend. Do not expose the OpenAI key in frontend environment variables.

## 360° virtual tour

A genuine 360° viewer needs an equirectangular panorama (normally a 2:1 image) or a 360° video captured for the property. The current project assets do not include a 360° panorama, so a normal photograph should not be presented as a true 360° tour.
