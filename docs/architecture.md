# Requirements and decisions

| ID | Requirement | Verification |
|---|---|---|
| R1 | Create/remove typed requirements | Model tests; UI smoke test |
| R2 | Record ADR title, context, decision and status | Model tests; UI smoke test |
| R3 | Add, drag, connect and remove diagram components | Browser smoke test |
| R4 | Persist workspace across reloads | Serialization tests; browser smoke test |
| R5 | Export versioned JSON | Serialization tests; browser smoke test |

## ADR-001 — Local-first storage
Use browser localStorage rather than a database. This removes deployment dependencies and avoids sending workspace data to a backend. Trade-off: single-browser persistence, no collaboration, storage quota and loss on clearing browser data.

## ADR-002 — React Flow
Use a maintained graph editor library for nodes, connections and viewport controls instead of implementing a canvas engine. Trade-off: dependency on its graph model.

## ADR-003 — Versioned workspace
Keep requirements, ADRs and graph data in one versioned JSON object. Export uses the same representation. Unsupported versions fall back to the initial workspace. No import or migration is implemented in this MVP.

## Boundaries
Next.js client UI handles interaction; pure TypeScript model handles validation and serialization; browser storage provides persistence. No server API, authentication, multiple projects or collaborative editing. UI and storage behavior require browser verification.
