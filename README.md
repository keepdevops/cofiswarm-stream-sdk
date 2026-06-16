# cofiswarm-stream-sdk

Cofiswarm component: `stream-sdk`.

- Layout: [REPO-STANDARD-LAYOUT](https://github.com/keepdevops/cofiswarmdev/blob/main/docs/REPO-STANDARD-LAYOUT.md)
- Migration: [MIGRATION-SPRINTS](https://github.com/keepdevops/cofiswarmdev/blob/main/docs/MIGRATION-SPRINTS.md)

## FHS paths

| Path | Purpose |
|------|---------|
| `/etc/cofiswarm/stream-sdk/` | config |
| `/var/lib/cofiswarm/stream-sdk/` | state |
| `/var/log/cofiswarm/stream-sdk/` | logs |

## Test

```bash
./test/scripts/assert-layout.sh stream-sdk
```
