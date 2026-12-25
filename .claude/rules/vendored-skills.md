---
paths:
  - "plugins/nt-vendor/**"
  - "vendor/**"
---

# Vendored skills

- Treat each skill as our reviewed copy. Nothing fetches upstream.
- Read every line of an upstream change before copying it in by hand.
- Record the source, commit, and license in `vendor/NOTICE.md` and in the skill's
  `vendored:` comment.
- Store the upstream license text in `vendor/licenses/`. Mark a missing one `unstated`.
- Reference public skills as `nt-vendor:<name>`.
