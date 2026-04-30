# Capital Group Investment Assistant

## Overview

A premium, enterprise-grade financial intelligence platform for investment directors at Capital Group. Built for VC demos showcasing AI-powered investment advisory capabilities.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite, Tailwind CSS, Recharts, Framer Motion
- **AI**: OpenAI via Replit AI Integrations (gpt-5.4 text, gpt-audio voice)

## Key Features

### Tab 1: AI Advisor Copilot (default, /)
- Real-time conversational AI with streaming text responses
- Voice-enabled interface using OpenAI gpt-audio speech-to-speech
- Dynamic insight tiles that animate in as AI discusses relevant topics
- Suggested question starters for quick demo flow

### Tab 2: Plan Snapshot (/plan-snapshot)
- KPI metrics: $4.28B assets, 48,732 participants, 87% participation
- Asset Growth & Participant Growth dual-axis chart
- Contribution Trends chart
- Executive Insights sidebar with strengths/risks/opportunities

### Tab 3: Allocation Analysis (/allocation)
- Current vs Proposed allocation comparison
- Diversification score improvement (63 → 82)
- Allocation insights sidebar

### Tab 4: Holdings Analysis (/holdings)
- Key metrics: Overlap 18%, Active Share 63%, Concentration -7.7pts
- Top 10 holdings comparison table with delta tracking
- Portfolio insights sidebar

### Tab 5: Proposal Builder (/proposals)
- 14 position changes (4 adds, 5 reductions)
- Fee impact -$1.02M, Committee readiness: High
- Full positions table with rationale

### Tab 6: Participant Outcomes (/participant-outcomes)
- Plan Fit: 86/100, Outcome Score: 89/100
- 10-year projection comparison
- Conservative/Base/Upside scenario analysis
- Outcome narrative

### Tab 7: Pitch Book Generator (/pitch-book)
- AI-powered streaming report generation
- Section selection, style choice
- Real-time streaming content display

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Architecture

- **Frontend**: `artifacts/capital-group/` — React+Vite dark-themed dashboard
- **Backend**: `artifacts/api-server/` — Express API server
  - `/api/openai/conversations` — AI chat conversation management
  - `/api/portfolio/*` — All portfolio data endpoints (static seed data)
  - `/api/report/generate` — AI pitch book streaming generation
- **AI Server Lib**: `lib/integrations-openai-ai-server/` — OpenAI client + audio utilities
- **AI React Lib**: `lib/integrations-openai-ai-react/` — Voice hooks (useVoiceRecorder, useVoiceStream)
- **DB Schema**: `lib/db/src/schema/` — conversations + messages tables

## Environment Variables

- `AI_INTEGRATIONS_OPENAI_BASE_URL` — Replit AI Integrations proxy URL (auto-set)
- `AI_INTEGRATIONS_OPENAI_API_KEY` — Replit AI Integrations key (auto-set)
- `DATABASE_URL` / `PGHOST` etc. — PostgreSQL connection (auto-set)
- `SESSION_SECRET` — Session secret

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
