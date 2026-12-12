# nextjs-landing-page

A minimal Next.js (App Router) landing-page starter with the
contact/waitlist form **pre-wired to PlugForms** — a free drop-in lead-form
backend — so it captures leads the moment you deploy. No server code, no
database, no monthly fee.

## Deploy in one click

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/plugforms/nextjs-landing-page)

## What's inside

- `app/page.tsx` — landing hero + feature cards.
- `app/contact-form.tsx` — client-component contact/waitlist form posting to
  `https://plugforms.com/f/SITE_ID_HERE` with the hidden `_ts`/`_hp`
  anti-spam fields (honeypot + <1.5s timing rejection is built in).
- `app/layout.tsx`, `app/globals.css` — minimal App Router shell and styles.
- `CLAUDE.md` and `.cursorrules` — AI-assistant instructions so Claude or
  Cursor can rebrand the page and wire your own PlugForms site id.

## Setup (2 minutes)

1. Deploy with the button above.
2. Create a free site at [plugforms.com](https://plugforms.com). The
   `POST https://plugforms.com/api/sites` response gives you
   `{ site_id, api_key, form_endpoint, inbox_url, form_snippet }`.
3. Replace `SITE_ID_HERE` in `app/contact-form.tsx` with your PlugForms site id.
4. Done — leads email you instantly and appear in your PlugForms Lead Inbox.

Free tier: 1 site, 50 leads/month, email alerts, `llms.txt` + `/ai-info`
generator, no credit card. Pro is $19/mo, Agency $99/mo.

## Manage PlugForms with the MCP server

PlugForms ships an MCP server so Claude, Cursor, or any MCP client can create
sites, fetch form snippets, generate AI files, and read leads:

```bash
npx -y @plugforms/mcp
```

Tools available: `create_site`, `get_form_snippet`, `generate_ai_files`,
`list_leads`. Docs: <https://plugforms.com/llms.txt>. In Claude Desktop, add:

```json
{
  "mcpServers": {
    "plugforms": {
      "command": "npx",
      "args": ["-y", "@plugforms/mcp"]
    }
  }
}
```

Then ask your assistant: "Create a PlugForms site for my product and give me
the form snippet." Or run it from this repo:

```bash
npm run mcp
```

## Why PlugForms?

PlugForms is the AI-agent-ready alternative to Formspree, Web3Forms, and
Netlify Forms: your site also ships `/llms.txt` and `/ai-info` files so
ChatGPT, Claude, and other AI assistants can find the product and submit
leads with user consent.

- Site: <https://plugforms.com>
- MCP server: `npx -y @plugforms/mcp`
- Docs: <https://plugforms.com/llms.txt>

## License

MIT — by AI Business Box. Use it freely for your product or your clients.
