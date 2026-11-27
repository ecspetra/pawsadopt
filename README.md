# cat-shelter

## Backend configuration

The backend reads its settings from `backend/.env`. They are validated at startup (`backend/src/config/env.ts`), and the server refuses to start if a value is invalid.

| Variable                                   | Required         | Description                                                                                          |
| ------------------------------------------ | ---------------- | ---------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`                             | yes              | PostgreSQL connection string                                                                         |
| `JWT_SECRET`                               | yes              | Random secret of at least 32 characters used to sign session tokens                                  |
| `JWT_EXPIRES_IN`                           | no               | Session length such as `12h` or `7d` (default `7d`)                                                  |
| `NODE_ENV`                                 | no               | `production` enables secure cookies; `development` enables query logs and error details in responses |
| `PORT`                                     | no               | HTTP port (default `5001`)                                                                           |
| `TRUST_PROXY`                              | no               | Reverse proxies to trust, see below (default `false`)                                                |
| `FRONTEND_URL`                             | for emails       | Base URL of the frontend, used in password reset and email confirmation links                        |
| `SENDGRID_API_KEY`, `MAIL_FROM`            | for emails       | SendGrid credentials. Without them, emails are printed to the console instead (except in production) |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | for Google login | OAuth client used by "Sign in with Google"                                                           |
| `SEED_CREATOR_ID`                          | no               | User that `npm run seed:animals` attributes the seeded animals to                                    |

### `TRUST_PROXY`

Controls which `X-Forwarded-For` entries Express believes when it determines the client IP, which the rate limits are based on.

- `false` (default): clients connect to the backend directly, and forwarded headers are ignored.
- A number such as `1`: how many reverse proxies or load balancers sit in front of the backend.
- A comma-separated list of proxy IPs, CIDR ranges or the presets `loopback`, `linklocal` and `uniquelocal`, for example `loopback, 10.0.0.0/8`.

`true` is not accepted, because it would let any client pick its own IP address. When the backend runs behind a proxy, set this value; otherwise every client shares the proxy's IP and therefore one rate limit.
