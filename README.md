# LeraHost

A community-powered hosting control center for web projects and game servers.

## Current status

This first delivery is a responsive Next.js dashboard foundation. It is a frontend preview only:
- Web hosting provisioning is not connected.
- Game server provisioning is not connected.
- Host agents are not implemented.
- Pelican integration is not configured.
- Authentication, database, billing, and monitoring are not configured.

Dashboard counters are placeholders, not live infrastructure metrics.

## Stack

- Next.js App Router
- React
- TypeScript
- CSS
- Vercel deployment target

## Local development

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Select the Next.js framework preset.
3. Deploy. No environment variables are required for this UI preview.

## Planned architecture

- Vercel: dashboard and control-plane API.
- Pelican Panel: game-server management integration, hosted on a separate Linux server.
- Host Agent: separately installed, permission-limited service on participating host devices.
- Web runtime: isolated static-site serving on approved host nodes.
- Database: persistent host, project, and deployment metadata.

## Security principles

- Host participation must be explicit and revocable.
- Do not expose host devices directly without an authenticated gateway.
- Do not execute uploaded code on a personal device without isolation and informed consent.
- Keep secrets in server-side environment variables, never in source control.
