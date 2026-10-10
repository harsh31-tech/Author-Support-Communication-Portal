# Write-up: BookLeaf Author Support & Communication Portal

**Approach.** I treated the problem as a ticket lifecycle with AI inserted at the two points where ops time is lost: triage and first-draft replies. I built the core flow first (author submits → ticket stored → admin triages → reply appears live for the author), then layered AI on top so the product still works when AI doesn't.

**What I prioritised**
1. **AI integration quality.** Classification and drafting are separate calls with separate prompts. The draft prompt carries the Knowledge Base (policies, timelines, tone, sample responses). Output is forced to JSON and validated with Zod, so malformed model output never reaches the database.
2. **Trust and safety of drafts.** Drafts are never auto-sent. The prompt forbids claiming actions that haven't happened (payment processed, issue escalated, reprint approved), so an admin can't accidentally promise something that wasn't done. Ticket text is treated as untrusted to resist prompt injection, and internal notes are never sent to the model.
3. **Graceful degradation.** Tickets are saved before AI runs; if the provider is down or rate-limited, the ticket still enters the queue with defaults and the admin writes the reply manually.
4. **Clean architecture and RBAC.** Routes → middleware → controllers → services; all LLM code isolated in one service; author queries always scoped to the authenticated author; admin routes role-gated.
5. **Real-time.** Socket.IO pushes admin replies and status changes to the author's open ticket without a refresh.

**Trade-offs**
- **Safety over fluency:** because drafts avoid asserting unverified facts, they sometimes read as "we will check X" rather than the confident "we've escalated this" shown in the sample responses. I judged that an admin adding the confirmation is safer than an AI inventing it.
- **Simplicity over token efficiency:** the full Knowledge Base is sent on each draft call. It is compact and only sent when an admin opens a ticket, but it isn't yet retrieved selectively by category.
- **OpenRouter** as the gateway trades a small extra hop for the ability to change models by changing one environment variable.
- **Attachments are UI-only,** and there is no retry queue for failed AI calls, to keep scope on the core flow.

**Evolving to production**
- Category-based Knowledge Base retrieval (or embeddings) and conversation summarisation to cut tokens as history grows.
- Inject real book/royalty data into drafts so replies cite actual figures and next payout dates.
- Background job queue with retries for classification, plus AI-failure alerting.
- Track AI suggestion vs. admin override to measure classification accuracy and tune prompts.
- SLA timers and escalation rules (e.g. Critical tickets unanswered for 48h), email notifications, and file storage for attachments.
- Rate limiting, audit logs, refresh tokens, automated tests, CI/CD and monitoring.
