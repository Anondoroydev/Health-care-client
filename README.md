# PH Health Care

Next.js frontend for the PH Health Care API.

## Requirements

- Node.js 20.9 or newer
- The PH Health Care API running and reachable by the frontend server
- Matching reset-password signing secret in the frontend and API environments

## Local development

```bash
npm ci
cp .env.example .env.local
npm run dev
```

The local API default is `http://localhost:5000/api/v1`. Set `BACKEND_API_URL` in `.env.local` if the API runs elsewhere. The app appends `/api/v1` when the configured URL contains only the origin.

## Production configuration

Set these environment variables in the frontend hosting platform before building:

| Variable | Required | Description |
| --- | --- | --- |
| `BACKEND_API_URL` | Yes | Reachable API base URL, for example `https://api.example.com/api/v1`. Keep this server-side; do not add the `NEXT_PUBLIC_` prefix. |
| `RESET_PASS_TOKEN` | For password reset | Must match the API's `RESET_PASS_TOKEN` exactly so reset links can be verified. |

The old `NEXT_PUBLIC_BASE_API_URL` setting remains supported for existing deployments. `BACKEND_API_URL` takes precedence. API requests fail with a clear configuration error when neither URL is configured, rather than silently calling localhost.

The API deployment also needs `FRONTEND_URL` set to the public frontend origin for Stripe success and cancel redirects. Serve both applications over HTTPS in production so the authentication cookies remain secure.

## Build and run

```bash
npm run build
npm run start
```

`npm run lint` runs ESLint.
