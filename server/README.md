# TAPME Backend

Express and MongoDB API for NFC profiles.

## Run

```bash
npm install
npm run dev
```

The server reads `PORT`, `MONGO_URI`, `CORS_ORIGIN`, and `ADMIN_KEY` from
`server/.env`.

Copy `.env.example` to `.env`, then replace the placeholder values:

```bash
cp .env.example .env
```

`CORS_ORIGIN` controls which frontend may call the API. `ADMIN_KEY` protects
profile create, update, delete, and list operations. Send it as the
`x-admin-key` request header.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/profiles/:slug` | Get a public profile |
| `GET` | `/api/profiles/:slug/vcard` | Download a profile vCard |
| `GET` | `/api/profiles` | List profiles (admin key required) |
| `POST` | `/api/profiles` | Create a profile (admin key required) |
| `PUT` | `/api/profiles/:slug` | Update a profile (admin key required) |
| `DELETE` | `/api/profiles/:slug` | Deactivate a profile (admin key required) |

Create and update requests accept `name`, `slug`, `role`, `organization`,
`branch`, `location`, `bio`, `email`, `phone`, `website`, `photo`, `socials`,
`theme`, and `isActive`. The slug cannot be changed after creation.
