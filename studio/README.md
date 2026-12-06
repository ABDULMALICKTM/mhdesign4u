# MHDesign4U Studio — Foundation MVP

A responsive workspace foundation for AI, design, development, creative resources and workflow planning.

## Included
- Dashboard and navigation for Overview, Projects, Integrations, Workflows and Asset Library.
- Project brief creation, listing and deletion using browser localStorage.
- Searchable integration catalogue with category filters and official setup links.
- Three workflow blueprints: product design handoff, Figma-to-code and creative campaign.
- Zero third-party runtime dependencies.

## Run locally
Requires Node.js 20+.

```bash
npm run dev
```

Open http://localhost:4173.

## Test
```bash
npm test
```

## Honest implementation status
This is a **front-end foundation/demo**, not a production-connected SaaS. Provider cards link to official developer portals; they do not authenticate or claim a live connection. Workflow cards are blueprints, not executed automations. Project briefs remain in the current browser only. No API keys are collected.

## Production architecture
1. Supabase Auth, Postgres and Storage for workspace identity, data and assets.
2. Server-side provider adapters for OpenAI, Anthropic, Gemini, OpenRouter and Hugging Face.
3. OAuth/API integrations for Figma, GitHub, Canva, Adobe, Vercel and Notion.
4. n8n webhook integration with signed callbacks and run-status tracking.
5. Vercel deployment previews, production publishing and domain management.

## Security gates
- Never expose provider secrets in browser code or localStorage.
- Use OAuth state/PKCE, least-privilege scopes, encrypted token storage and revocation.
- Enforce workspace-level authorization and audit logs before multi-tenancy.
- Validate webhook signatures; make workflow jobs idempotent.
- Require human approval for publishing, destructive repository changes and paid actions.
- Add rate limits, usage metering and provider health checks.

## Suggested implementation order
Supabase identity/data → GitHub integration → AI gateway → Figma import → n8n execution → Vercel deployment → creative-provider integrations.

Provider access, API limits, commercial usage and asset licensing must be verified individually before launch.