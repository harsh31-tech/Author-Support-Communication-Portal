# BookLeaf Author Support & Communication Portal

A full-stack web app where authors raise support tickets and the BookLeaf operations team triages and answers them with AI assistance. Two interfaces (Author, Admin), a REST API, real-time ticket updates, and AI-powered classification, priority scoring and response drafting.

> **Confidential:** built for the BookLeaf Publishing technical assignment. Keep this repository private.

- **Live demo (frontend):** https://author-support-communication-portal-dusky.vercel.app
- **API (backend):** `<RENDER_BACKEND_URL>`

## Test credentials

| Role   | Email | Password |
|--------|-------|----------|
| Admin  | `<admin@bookleaf.com>` | `<Admin@12345>` |
| Author | `<priya.sharma@email.com>` | `<Priya@123>` |

> The Render free tier sleeps when idle, so the first request can take 30-60 seconds.

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Frontend | React 19, Vite, Tailwind CSS 4, React Router, Axios, Lucide, socket.io-client |
| Backend | Node.js, Express 5 (ES modules) |
| Database | PostgreSQL (Neon) via Prisma ORM |
| Auth | JWT + bcrypt, role-based access (`AUTHOR` / `ADMIN`) |
| Real-time | Socket.IO (WebSockets) |
| Validation | Zod |
| AI | OpenRouter API, model chosen through an environment variable |
| Hosting | Vercel (frontend), Render (backend), Neon (database) |

## Project structure

```
backend/
  prisma/            schema.prisma, migrations, seed.js (loads the provided dataset)
  src/
    controllers/
      admin/         ticket queue/details, dashboard stats, internal notes
      author/        author profile + books, author tickets, ticket messages
    knowledge_base/  bookleafKnowledgeBase.js (policies, tone, sample responses)
    lib/             prisma client, socket.io setup
    middlewares/     auth + role checks
    routes/          authRoute, authorRoute, ticketRoute, adminRoute
    services/        aiService.js (all LLM logic lives here)
    validators/      zod schemas
    app.js / server.js
frontend/
  src/
    api/             axios instance, socket client
    components/      admin_ui, author_ui, shared panels, route guards
    pages/           auth, author, admin
```

## Run locally

**Prerequisites:** Node 20+, a PostgreSQL database (a free Neon DB works), an OpenRouter API key.

```bash
# 1. Backend
cd backend
cp .env.example .env        # fill in values (see below)
npm install                 # also runs `prisma generate`
npx prisma migrate deploy   # create tables
npm run seed                # load the 10 authors / 18 books from the sample dataset
npm run dev                 # http://localhost:<PORT>

# 2. Frontend (new terminal)
cd frontend
cp .env.example .env        # set the API + socket URL
npm install
npm run dev
```

### Environment variables

Secrets live only in `.env` files, which are git-ignored. They are never sent to or bundled into the frontend; every LLM call happens server-side.

**Backend `.env`**

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Signing key for auth tokens |
| `OPENROUTER_API_KEY` | OpenRouter key (server-side only) |
| `OPENROUTER_MODEL` | Model id, e.g. a low-cost model; swappable without code changes |
| `PORT` | Server port |

**Frontend `.env`**

| Variable | Purpose |
|----------|---------|
| `VITE_API_URL` | Backend base URL (used by Axios and Socket.IO) |

> `<VERIFY: rename these to match your actual .env.example>`

---

## Architecture decisions

- **Layered backend:** routes → middleware → controllers → services → Prisma. Controllers handle HTTP concerns; `aiService.js` is the only place that knows about the LLM, so providers or prompts can change without touching ticket logic.
- **Controllers split by role** (`admin/` vs `author/`) which mirrors the route and permission boundaries.
- **Postgres + Prisma:** the data is relational (Author → Books → Tickets → Messages/Notes), and Prisma gives typed queries, migrations and enums for status, priority and category.
- **User and Author are separate models:** `User` handles login and role; `Author` holds the publishing profile from the dataset and links to a `User`. This lets the dataset be seeded independently of accounts.
- **Messages and internal notes are separate tables** (`TicketMessage`, `TicketNote`). Internal notes can never leak to an author because they are a different model and are excluded from author endpoints and from AI prompts.
- **AI suggestion vs. final value:** a ticket stores `aiSuggestedCategory` / `aiSuggestedPriority` alongside the live `category` / `priority`. Admins can override the live values, and the original AI output is preserved for auditing and accuracy tracking.
- **Socket.IO for real-time:** when an admin replies or changes status, the server emits an event so the author's ticket view updates without a refresh.
- **Role-based access:** JWT auth middleware on protected routes; author endpoints always scope queries to the authenticated author's id; admin routes require the `ADMIN` role.

### Data model (summary)

`User` (role) 1—0..1 `Author` 1—* `Book`; `Author` 1—* `Ticket` (optionally linked to a `Book`); `Ticket` 1—* `TicketMessage` (`isAdmin` flag) and 1—* `TicketNote` (admin only); `Ticket` → `assignedAdmin` (`User`). Enums: `TicketStatus`, `TicketPriority`, `TicketCategory`. See `backend/prisma/schema.prisma`.

---

## AI integration

All AI logic is in `backend/src/services/aiService.js`.

### Two separate calls, two separate jobs

1. **`classifyTicket({subject, description})`** runs when a ticket is created. It returns `{category, priority, reason}`.
2. **`generateResponseDraft({...})`** runs when an admin opens a ticket. It returns an editable draft.

### Prompt strategy

- **Classification prompt:** lists the six allowed categories and four priorities with short guidance for each (for example, a wrong or duplicate ISBN is HIGH; general questions are LOW). It also tells the model not to treat a reported problem as verified.
- **Draft prompt:** includes the BookLeaf Knowledge Base (policies, timelines, tone guidelines, sample query → response pairs) plus the ticket, optional book context and prior conversation. The rules require the draft to acknowledge the author's concern first, be specific, and end with a clear next step.
- **Anti-hallucination rules:** the model must never claim a payment was processed, an issue escalated, a re-sync triggered or a reprint approved unless the supplied context confirms it. It states what *needs to be checked* instead. The draft is reviewed by an admin, so policy and timelines come from the Knowledge Base while case-specific facts are only used if provided.
- **Prompt-injection hardening:** ticket text and conversation are passed as JSON data (`JSON.stringify`) and the prompt explicitly instructs the model to treat them as untrusted and ignore embedded instructions.
- **Privacy:** internal notes are never included in the prompt. Only author/admin conversation messages are.
- **Low temperature (0.2)** for consistent, predictable output.

### Structured output and validation

The model must return JSON only. The service strips Markdown fences, extracts the JSON object if extra text surrounds it, then validates it with **Zod** (enum-checked category/priority, length limits on reason and draft). Invalid output is rejected rather than stored.

### Error handling and graceful degradation

- Missing key/model env vars, HTTP errors (including rate limits), empty responses, invalid JSON and an 80-second timeout (`AbortSignal.timeout`) all raise clear errors.
- Ticket creation does **not** depend on the AI: a ticket is saved first with defaults (`GENERAL_INQUIRY` / `MEDIUM`), and AI classification is applied when it succeeds. If the AI fails, the ticket stays in the queue and the admin can classify it and write a reply manually.
- The draft is optional in the admin UI; if generation fails, the admin writes the response by hand.

> `<VERIFY: confirm the controllers wrap these calls in try/catch exactly as described above, and adjust wording if your behaviour differs.>`

### Cost management

- **Two small, focused calls** instead of one large one. The classification call carries only the subject and description. The Knowledge Base is **not** sent for classification.
- The Knowledge Base is sent as **compact JSON** (no pretty-printing) and only on draft generation, which is triggered by an admin opening a ticket, not on every ticket event.
- The model is configurable, so a small, cheap model can be used for both tasks.
- Drafts are stored on the ticket (`aiResponseDraft`) so they are not regenerated unnecessarily.
- Responses are bounded by schema limits (reason ≤ 500 chars, draft ≤ 5000 chars).

### Model choice

OpenRouter is used as a single gateway so the model can be swapped through `OPENROUTER_MODEL` without code changes, which allows trying a low-cost model first and moving to a stronger one if classification accuracy or tone needs it. Classification and drafting from a fixed Knowledge Base are well within the reach of small, inexpensive models.
`<ADD: the exact model you deployed with and one sentence on why.>`

---

## API documentation

All routes are prefixed with `/api`. Protected routes need `Authorization: Bearer <token>`. Errors return JSON with an appropriate status code (400 validation, 401 unauthenticated, 403 forbidden, 404 not found).

Route groups mounted in `app.js`:

| Prefix | Access | Purpose |
|--------|--------|---------|
| `/api/auth` | Public | Signup and login, returns JWT |
| `/api/author` | Author | Author profile and own books |
| `/api/author/tickets` | Author | Create tickets, list own tickets, view a ticket, add messages |
| `/api/admin` | Admin | Ticket queue, ticket details, status/priority/category updates, assignment, internal notes, AI draft, send response, dashboard stats |

### Endpoint reference

> **`<FILL IN>`**: copy the exact method + path for every route from `authRoute.js`, `authorRoute.js`, `ticketRoute.js` and `adminRoute.js` into the table below. If you paste those four files to me, I'll complete this section for you.

| Method | Path | Auth | Description | Body / Query |
|--------|------|------|-------------|--------------|
| POST | `/api/auth/signup` | Public | | |
| POST | `/api/auth/login` | Public | | |
| ... | ... | ... | ... | ... |

### Real-time events

Socket.IO connection from the frontend uses the same backend URL. `<LIST the event names you emit/listen to, e.g. ticket updated, new message>`.

---

## Edge cases handled

- Books still in production (no publication date, MRP or ISBN yet) and books with zero royalty or zero payout display cleanly.
- Tickets can be about a specific book or "General / Account Level".
- AI failure does not block ticket creation.
- Authors can only ever read their own books and tickets.

## Known limitations / next steps

- **Token usage:** the full Knowledge Base is sent on every draft call. Next step: retrieve only the sections relevant to the ticket's category, and cap or summarise long conversation history.
- **Book context:** pass live book and royalty figures into the draft prompt so replies can cite real numbers.
- **No retry/backoff queue** for AI failures; add a background job that retries classification.
- **File attachments** are UI-only (as permitted by the brief).
- **Rate limiting** on login and ticket creation, and refresh tokens / token revocation.
- **Tests:** add unit tests for `aiService` (mocked LLM) and API integration tests.
- **CORS** currently allows a single configured origin; move it to an environment variable.
- Add feedback on AI classification accuracy using the stored AI suggestion vs. the final admin value.
