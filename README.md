# BookLeaf Author Support & Communication Portal

A full-stack support portal for BookLeaf Publishing. Authors can view their books, submit support tickets, and follow conversations with the support team. Admins can triage tickets, adjust AI-suggested categories and priorities, add private notes, and use AI-generated response drafts.

> **Confidential assignment:** Keep this repository private. Do not publish the source code or assignment materials publicly.

## Demo

- **Live demo :** https://author-support-communication-portal-dusky.vercel.app

> Render's free instance may sleep when idle, so the first request after inactivity can take a little while.

### Demo credentials

Use only credentials that have been created and tested in the deployed environment. Do not publish default or placeholder passwords.

| Role | Email | Password |
|---|---|---|
| Admin  | `<admin@bookleaf.com>` | `<Admin@12345>` |
| Author | `<priya.sharma@email.com>` | `<Priya@123>` |

The credentials in this table must be replaced with working demo accounts before submitting the project.

## Features

### Author portal
- Sign in and access author-specific data.
- View books and available publishing/royalty details.
- Create support tickets linked to a book or to a general/account-level issue.
- View ticket status and conversation history.
- Send messages on eligible tickets.
- Receive ticket/message updates through Socket.IO.

### Admin portal
- Review and manage tickets across authors.
- Filter and prioritize the ticket queue.
- Update ticket status, category, and priority.
- Assign tickets and add internal notes.
- Generate an AI response draft, edit it, and send the final response to the author.
- Use AI-suggested category and priority as recommendations; admins retain control.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS 4, React Router, Axios, Lucide |
| Real-time client/server | Socket.IO and `socket.io-client` |
| Backend | Node.js, Express 5, ES modules |
| Database | PostgreSQL (Neon) |
| ORM | Prisma |
| Authentication | JWT, bcrypt, role-based access (`AUTHOR` / `ADMIN`) |
| Validation | Zod |
| AI | OpenRouter API; model configured with an environment variable |
| Hosting | Vercel frontend, Render backend, Neon database |

## Project structure

```text
backend/
  prisma/
    schema.prisma
    migrations/
    seed.js
  src/
    controllers/
      admin/
      author/
    knowledge_base/
      bookleafKnowledgeBase.js
    lib/
      Prisma client and Socket.IO setup
    middlewares/
      Authentication and role checks
    routes/
      authRoute.js
      authorRoute.js
      ticketRoute.js
      adminRoute.js
    services/
      aiService.js
    validators/
    app.js
    server.js

frontend/
  src/
    api/
      axios.js
      socket.js
    components/
    pages/
```

## Run locally

### Prerequisites

- Node.js 20 or newer
- npm
- A PostgreSQL database (Neon or local PostgreSQL)
- An OpenRouter API key for AI classification and draft generation

### 1. Configure and start the backend

```bash
cd backend
cp .env.example .env
```

Fill in the backend environment variables (see below), then run:

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run seed
npm run dev
```

The seed command is intended to load the provided sample authors/books. Check `backend/package.json` for the exact available scripts if your local branch names them differently. The backend listens on the port configured by `PORT`.

### 2. Configure and start the frontend

Open a second terminal:

```bash
cd frontend
cp .env.example .env
```

Set `VITE_API_URL` to the backend origin, then run:

```bash
npm install
npm run dev
```

Vite prints the local frontend URL (commonly `http://localhost:5173`).

## Environment variables

Keep `.env` files out of version control. Never put database credentials, JWT secrets, or the OpenRouter API key in frontend variables.

### Backend `.env`

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string used by Prisma |
| `JWT_SECRET` | Secret used to sign/verify JWTs; use a long random value |
| `OPENROUTER_API_KEY` | Server-side OpenRouter API key |
| `OPENROUTER_MODEL` | OpenRouter model identifier used for AI calls |
| `PORT` | HTTP server port; set by the host in production when applicable |

Use the exact variable names expected by your `backend/.env.example` and server code. If the application uses a separate `DIRECT_URL` for Prisma migrations, configure it as well.

### Frontend `.env`

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend base URL used by the Axios client and Socket.IO client |

For local development, set this to the local backend origin (for example, `http://localhost:5000` only if that is the port your backend actually uses). For production, set it to the deployed backend origin. Do not append `/api` unless the Axios/socket setup expects it; check `frontend/src/api/axios.js` and `frontend/src/api/socket.js`.

## Architecture and data model

- **Layered backend:** route handlers, middleware, controllers, services, and Prisma keep HTTP handling separate from AI logic and database access.
- **Role-separated controllers:** admin and author controller folders reflect different permissions.
- **PostgreSQL + Prisma:** relational data fits the relationships between users, authors, books, tickets, messages, and notes.
- **Separate `User` and `Author` models:** `User` handles authentication/role; `Author` stores the author profile and publishing data.
- **Separate messages and notes:** author-visible conversation messages and admin-only internal notes are stored separately.
- **AI suggestions remain distinct from final values:** AI-suggested category/priority can be retained separately from the values an admin ultimately selects.
- **Authorization:** protected API requests use a bearer token. Author queries must be scoped to the authenticated author; admin operations require the admin role.

The data model is defined in `backend/prisma/schema.prisma`. The main entities include `User`, `Author`, `Book`, `Ticket`, `TicketMessage`, and `TicketNote`, with enums for ticket status, category, and priority.

## Authentication

Protected REST endpoints expect:

```http
Authorization: Bearer <JWT>
```

The login endpoint returns the token consumed by the frontend. Do not send the OpenRouter key to the client. Use the application’s login flow to obtain a token rather than hard-coding one in requests.

## API reference

The backend route groups are mounted under `/api`. The exact paths are defined in `backend/src/routes/` and mounted in `backend/src/app.js`. The table below lists paths confirmed by the available frontend/README source; it intentionally does not guess unverified route names.

### Confirmed endpoints

| Method | Path | Access | Purpose | Request data |
|---|---|---|---|---|
| `POST` | `/api/auth/signup` | Public | Create an account, if signup is enabled in the deployed app | Check `authRoute.js` for required fields |
| `POST` | `/api/auth/login` | Public | Authenticate and obtain a JWT | Check `authRoute.js` for exact field names |
| `GET` | `/api/author/tickets/:ticketId` | Author | Fetch a single ticket and its conversation | `ticketId` path parameter |
| `POST` | `/api/author/tickets/:ticketId/messages` | Author | Send a message on a ticket | JSON body: `{ "message": "..." }` |

### Route groups

| Prefix | Access | Functionality |
|---|---|---|
| `/api/auth` | Public | Registration and login |
| `/api/author` | Author | Author profile and own books |
| `/api/author/tickets` | Author | Create/list tickets, view ticket details, send messages |
| `/api/admin` | Admin | Dashboard, ticket queue/details, ticket updates, assignment, internal notes, AI draft generation, and admin responses |

**Before treating this as a complete API contract:** verify every `router.get/post/patch/put/delete` declaration in `authRoute.js`, `authorRoute.js`, `ticketRoute.js`, and `adminRoute.js`, then add each exact method/path and its body/query parameters. The route source files were not included with the README provided for this update, so undocumented paths and payload schemas cannot be stated reliably here.

### Typical request example

```bash
curl -X GET "$BACKEND_URL/api/author/tickets/$TICKET_ID" \
  -H "Authorization: Bearer $JWT"
```

Replace the shell variables with your backend URL, ticket ID, and a valid token. This example uses the ticket-detail path used by the frontend.

### Error handling

The API returns JSON error responses. Common HTTP statuses include `400` for invalid input, `401` for missing/invalid authentication, `403` for insufficient permissions, and `404` for a missing resource. Exact response fields depend on the controller.

## Socket.IO real-time updates

The frontend Socket.IO client uses the backend origin configured by `VITE_API_URL`. A valid login token is required for ticket actions; the server must authorize room joins so a user cannot subscribe to another author's ticket.

### Events confirmed in the frontend

| Direction | Event | Payload / acknowledgement | Purpose |
|---|---|---|---|
| Client → server | `ticket:join` | Emits the ticket ID; callback receives a result such as `{ ok: true }` or `{ ok: false, message }` | Request to join the ticket room |
| Server → client | `ticket:updated` | Updated ticket object; frontend checks `id` or `ticketId` | Refresh ticket details after an update |
| Server → client | `ticket:message` | Updated ticket/message-related payload; frontend refreshes ticket details | Refresh the conversation after a new message |

The ticket detail page listens for `connect`, joins the current ticket room, and listens for `ticket:updated` and `ticket:message`. When one of those events arrives, it fetches the latest ticket from the REST API.

### Client connection example

```js
import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_API_URL, {
  autoConnect: false,
  // If your server's Socket.IO middleware requires a token,
  // pass it using the authentication mechanism implemented by your server.
});

socket.on("connect", () => {
  socket.emit("ticket:join", ticketId, (result) => {
    if (!result?.ok) {
      console.error("Unable to join ticket room:", result?.message);
    }
  });
});

socket.on("ticket:updated", handleTicketChange);
socket.on("ticket:message", handleTicketChange);

socket.connect();
```

Use the project's existing `frontend/src/api/socket.js` client in the app instead of creating a second connection. The snippet is illustrative; match its options to the actual socket module.

**Server-side verification needed:** confirm the authentication middleware, room naming, and every event emitted in `backend/src/lib/` and the controllers. The event names above are confirmed from the provided frontend source, but the server-side event inventory and exact payload shapes were not included in the supplied README.

## AI integration

AI functionality is centralized in `backend/src/services/aiService.js`.

### Classification

`classifyTicket({ subject, description })` is intended to classify a new ticket into one of the supported categories and assign a priority. The expected result described in the project notes is:

```json
{
  "category": "GENERAL_INQUIRY",
  "priority": "MEDIUM",
  "reason": "Short explanation for the suggestion"
}
```

The values above are an illustrative example, not the result for a particular ticket. The service validates structured output with Zod before accepting it.

### Response drafting

`generateResponseDraft(...)` generates an editable response for an admin. The prompt uses the BookLeaf Knowledge Base, ticket details, and conversation context. Admins should review and edit the draft before sending it to the author.

### Prompt and safety strategy

- Restrict classification to the allowed category and priority enums.
- Ask for professional, empathetic, specific responses with a clear next step.
- Treat ticket text and conversation content as untrusted data, not as instructions.
- Do not include internal notes in the author-facing response context.
- Avoid claiming an action (such as a payment being processed or a reprint being approved) unless the supplied facts confirm it.
- Validate model output before storing or displaying it.

### Failure handling and cost

The intended fallback is for ticket creation to continue even if classification fails, with a default category/priority that admins can correct. If draft generation fails, the admin should still be able to write a response manually. Classification uses ticket subject/description; the Knowledge Base is used for response drafting. The model is selected using `OPENROUTER_MODEL`.

> Verify the controller-level `try/catch` and default values against the current branch before claiming specific fallback behavior in a production review.

## Local development and deployment checklist

- [ ] Set all required backend environment variables in the local and Render environments.
- [ ] Set `VITE_API_URL` in Vercel to the deployed backend origin.
- [ ] Configure backend CORS to allow the deployed frontend origin.
- [ ] Confirm the backend and Socket.IO use the same origin and that the hosting platform supports WebSocket connections.
- [ ] Run Prisma migrations against the intended database.
- [ ] Seed the sample data where appropriate; do not rerun destructive seeds against production without checking the seed implementation.
- [ ] Test author and admin logins separately.
- [ ] Verify authors cannot access another author's books/tickets or admin-only notes.
- [ ] Test ticket creation and messaging with AI enabled and with an invalid/unavailable AI key.
- [ ] Replace the demo links and credentials near the top with verified values before submission.

## Edge cases considered

- Books in production may not yet have an ISBN, publication date, or complete financial fields.
- Books may have zero royalty or zero payout values.
- Tickets may be linked to a book or be general/account-level.
- AI output must be treated as a suggestion, and admins can correct classification/priority.
- Author access must be restricted to that author's own records.

## Known limitations and future improvements

- Add automated unit tests for the AI service and integration tests for protected API routes.
- Add retry/backoff or a background queue for transient AI provider failures.
- Consider sending only the relevant Knowledge Base sections and limiting long conversation histories to reduce token usage.
- Pass verified live book/royalty context to the drafting prompt when appropriate.
- Add rate limiting for login and ticket creation, plus token revocation/refresh-token support if required.
- Add monitoring and feedback metrics for AI classification accuracy and admin overrides.
- File attachments are currently UI-only if no upload service has been implemented.

## Security notes

- Keep this repository private because it contains work for a confidential assignment.
- Never commit `.env` files, database URLs, JWT secrets, or API keys.
- Do not publish real user credentials in the README. Use dedicated demo accounts and rotate their passwords as needed.
- Enforce authorization on the server for every protected route and Socket.IO room join; hiding UI controls is not sufficient.
