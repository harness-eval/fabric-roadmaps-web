# fabric-roadmaps-web

Next.js App Router frontend for Fabric Roadmaps (US-101: sign in and land on Browse).

**Ownership:** Web UI only (pages, design tokens, client session routing). The NestJS API lives in `fabric-roadmaps-api`.

**Spanning ADRs:** Application-stack and cross-repo decisions live in the `eval-golden` workspace under `application-fabric-learnmap/docs/adr/` (see ADR 0001).

## Local development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Requires the API at the URL in `NEXT_PUBLIC_API_BASE_URL` (default `http://localhost:3001`).
