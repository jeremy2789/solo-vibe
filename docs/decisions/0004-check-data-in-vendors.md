# 0004: Package names for scripted checks live in vendors.yaml

- Status: accepted
- Date: 2026-11-30

## Question
`check/no-error-tracking` looks for error-tracking or logging libraries in a project's dependency
files. Where do those library names live, given that product names may only appear in one file?

## Decision
An optional `packages` field on each vendor in `content/vendors.yaml`, keyed by check id. A name
ending in `/` matches a whole package scope. The build validates the field (only checks that have a
script may be named), then writes the names to `plugin/skills/review/scripts/scan-data.json`. The
scanner CLI reads that file from its own folder; `scanRepo(snapshot, data)` stays pure and the
plugin scripts keep using Node built-ins only.

## Trade-offs
- One file still holds every product name, so updating a vendor stays a one-file change.
- The scan data is generated, so the plugin and the engine tests use the same names.
- Package names were written from memory; they are draft content and need a person to check them.

## Revisit when
A second scripted check needs vendor data shaped differently from a package list.
