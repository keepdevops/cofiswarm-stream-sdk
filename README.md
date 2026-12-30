# cofiswarm-stream-sdk

Shared SSE event contract for Cofiswarm architect streaming: a markdown spec plus matching TypeScript and Go type stubs.

## What it does

This repository is a **contract package**, not a streaming client or server. It holds:

| Path | Role |
|---|---|
| [`spec/sse-events.md`](spec/sse-events.md) | Documents the SSE event sequence for `POST /api/architect/stream` across modes (`flat`, `cascade`, `pipeline`, `router`, …) and describes event payloads. |
| [`typescript/events.ts`](typescript/events.ts) | TypeScript `SseEventType` union, `SseEvent<T>`, and payload interfaces (`SessionEventData`, `TokenEventData`, `AgentDoneEventData`, `MetricsEventData`, `DoneEventData`). |
| [`go/events.go`](go/events.go) | Go package `streamsdk` with event-name constants and payload structs for `session`, `token`, and `agent_done` only. |
| [`fixtures/*.reference`](fixtures/) | Non-runnable reference snapshots of UI stream API / expectation test code from elsewhere in the Cofiswarm stack. |
| [`test/`](test/) | XDG-shaped standalone sandbox plus a layout assert script. |

There is no SSE parser, HTTP handler, or npm runtime dependency graph in this tree.

## How it fits in Cofiswarm

Part of [Cofiswarm](https://keepdevops.github.io/cofiswarm-desktop/). Cofiswarm Go repos are self-supporting modules of a larger Go application. This module is the shared name/shape of architect-stream SSE events so dispatch and UI code can agree on event types without embedding a full stream implementation here.

Author: Bret Kuhne, Coficube LLC.

## Requirements

- **Bash** — for the layout test (`test/scripts/assert-layout.sh`).
- **Make** — optional; `make test` wraps the layout script.
- **Go 1.22+** — only needed if you compile `go/events.go`. This repo ships **no `go.mod`**, so `go build` at the repo root fails until you provide a module (see below).
- **Node.js / npm** — optional. `package.json` names `@keepdevops/cofiswarm-stream-sdk` (`private: true`, version `0.1.0`) and points `"types"` at `typescript/events.ts`. There are no runtime dependencies.
- **TypeScript** — optional, for a local typecheck of `typescript/events.ts`.

## Install / build

Clone the repository. There is nothing to install for normal use of the spec and type files.

```bash
git clone https://github.com/keepdevops/cofiswarm-stream-sdk.git
cd cofiswarm-stream-sdk
```

### Layout test

```bash
make test
# ./test/scripts/assert-layout.sh stream-sdk
# ok: standalone layout for stream-sdk
```

Same check without Make:

```bash
./test/scripts/assert-layout.sh stream-sdk
# ok: standalone layout for stream-sdk
```

### Go types

`go build ./go` fails today because there is no module:

```text
go: cannot find main module, but found .git/config in <repo>
	to create a module there, run:
	go mod init
```

The package itself compiles when given a module. Verified by copying `go/events.go` into a temporary module and running `go build .` (exit 0).

### TypeScript types

With TypeScript available (for example `npx -p typescript tsc`), `typescript/events.ts` typechecks under `strict` with `noEmit` (verified exit 0).

### npm package contents

`package.json` is `private: true`. A dry-run pack includes the README, `package.json`, `spec/`, `typescript/`, and `fixtures/` — **not** `go/`:

```bash
npm pack --dry-run
# @keepdevops/cofiswarm-stream-sdk@0.1.0
# … spec/sse-events.md, typescript/events.ts, fixtures/*.reference …
```

## Usage

### Read the contract

Start with [`spec/sse-events.md`](spec/sse-events.md). It defines mode-specific event sequences (`session`, `token`, `agent_done`, `stage`, `selected`, `synthesis_start`, `metrics`, `done`, …) for architect SSE dispatch.

### TypeScript

Import the types from the source file (or from a packed tarball if you publish one later):

```ts
import type {
  SseEventType,
  SseEvent,
  SessionEventData,
  TokenEventData,
  AgentDoneEventData,
  MetricsEventData,
  DoneEventData,
} from './typescript/events';
```

### Go

Package name is `streamsdk`. Until a `go.mod` exists, copy or vendor `go/events.go` into a module you control, then use the constants / structs:

```go
import "…/streamsdk" // module path is yours until this repo publishes one

_ = streamsdk.EventSession // "session"
_ = streamsdk.TokenData{Agent: "architect", Text: "…"}
```

### Test sandbox env

Integration helpers can source the sandbox XDG roots (this repo’s layout test does not require it, but the script is present):

```bash
source ./test/scripts/env.sh
# COFISWARM_TEST_ROOT=…/test/standalone
# XDG_CONFIG_HOME=…/test/standalone/config
# XDG_DATA_HOME=…/test/standalone/share
# XDG_STATE_HOME=…/test/standalone/state
```

## Configuration

This package **reads no configuration** of its own (no config files, env vars, or log paths at runtime). The test sandbox under `test/standalone/` mirrors an XDG-shaped tree (`config/`, `share/`, `state/`, plus `opt/` and `run/`) so other Cofiswarm components can point `XDG_*` at it during tests. A copy of the SSE spec also sits at `test/standalone/config/cofiswarm/stream-sdk/sse-events.md` for that sandbox.

## Status / limitations

Honest inventory of what is incomplete or inconsistent today:

- **No streaming implementation** — no client, server, or event parser; types and docs only.
- **No `go.mod`** — the Go package is not fetchable with `go get` from this repository as published.
- **Incomplete Go payload types** — constants exist for `stage`, `selected`, `synthesis_start`, `metrics`, `done`, and `error`, but only `SessionData`, `TokenData`, and `AgentDoneData` structs are defined.
- **Spec vs typed fields disagree** — the markdown spec documents `token` as `{agent, delta}` and `done` as `[DONE]`; the TypeScript/Go types use `text` on tokens and a structured `DoneEventData` (`mode`, `final?`) in TypeScript. Treat the code types and the spec as **not fully aligned** until reconciled.
- **npm package is private** — `"private": true`; not set up as a published registry package. Packaged files omit `go/`.
- **Fixtures are references only** — `fixtures/*.reference` are snapshots that import paths from another UI codebase; they are not executed by this repo’s tests.
- **Only automated check** — `make test` / `assert-layout.sh` verifies the standalone directory layout for role `stream-sdk`. There are no unit tests of the TypeScript or Go types here.
- **No CI workflow** in-tree (previously removed).

## License

Apache License 2.0. See [`LICENSE`](LICENSE).

Copyright 2026 Bret Kuhne, Coficube LLC.
