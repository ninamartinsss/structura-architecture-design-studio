# STRUCTURA — Architecture Design Studio

A local-first software architecture workspace for recording requirements, architectural decisions (ADRs), and interactive system diagrams.

## Getting started
Requires Node.js 22.
```sh
npm install
npm run dev
```
Open http://localhost:3000. Add requirements and decisions, create diagram nodes, connect handles, drag nodes, and export the workspace as JSON. Changes are saved in browser local storage. Select a node or edge and press Delete to remove it.

## Architecture
Next.js and React Flow provide the interactive workspace; a pure TypeScript model handles validation and serialization. Browser localStorage stores the versioned workspace.

## Verification
```sh
npm test
npm run build
```
See [architecture and requirements](docs/architecture.md). This MVP supports one workspace per browser, no authentication, collaboration, server persistence or JSON import. Export is a backup for external use. Browser storage can be cleared. MIT licensed.
