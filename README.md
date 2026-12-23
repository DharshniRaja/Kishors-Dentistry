# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Dental assistant chatbot

The chatbot is shared by every page through `src/main.jsx`. Its frontend is in
`src/Chatbot.jsx` and `src/Chatbot.css`. Requests are sent to the secure
`/api/chat` endpoint in `server.mjs`; the API key remains on the server.

1. Copy `.env.example` to `.env`.
2. Set `AI_API_KEY` to a key for an OpenAI-compatible chat-completions provider.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

Without `AI_API_KEY`, the chatbot still opens and provides verified quick
suggestions, but custom AI questions return a clear configuration error.

For a production build, run `npm run build` and then `npm start`.
