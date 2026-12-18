# E-commerce Web Application: frontend (React + Vite)

## Run locally
Start the backend first (see the backend repo), then:

    npm install
    npm run dev        # http://localhost:5173, /api is proxied to http://localhost:5000

## Deploy to Netlify
Build command: `npm run build`. Publish directory: `dist`.
Add the environment variable `VITE_API_URL` = your deployed backend URL (no trailing slash), then redeploy.

`npm run build:demo` makes a single-file demo that uses a browser-only mock API instead of the backend.
