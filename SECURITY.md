# Security

## Reporting a problem

Please do not open a public issue for a security problem. Use GitHub's private reporting:
the **Security** tab of this repository, then **Report a vulnerability**. We aim to reply within
7 days.

Examples of what to report: the `review` scanner running or loading code from a scanned project,
the MCP server reading files or the network, or generated skills that could make an agent act
on hostile instructions.

## Wrong security advice

If a card or check gives advice that is unsafe, that is a security problem too. Report it the
same way if it is serious, or open an "outdated advice" issue if it is not.

## What we promise

- The plugin and MCP server run locally, are read-only, and send nothing. No telemetry.
- The hosted MCP endpoint is the same read-only server. It stores nothing and logs no request
  bodies, IPs or cookies.
- Pull requests that change `.github/` get extra review, because the deploy job holds a
  Cloudflare token.
- The scanner only reads files. It never runs code, scripts or git commands from the project.
- Content is education, not a security audit or legal advice.
