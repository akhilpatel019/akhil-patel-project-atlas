<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All portfolio copy, links and lists live in `src/data/portfolio.ts`; page sections only render it. Why: one place to edit content.
- Uploaded media is referenced through `src/assets/*.asset.json` pointers (import the JSON, use `.url`). Why: keeps binaries out of the repo.
- Scroll-linked motion goes through `useScrollFrame` (src/hooks) or `Reveal`/`useRevealPhase`; both must leave content visible without JS and skip for reduced motion. Why: SSR markup stays readable and accessible.

- Search and share tags for `/` (title, description, share image, JSON-LD) read `seo` and `siteUrl` from `src/data/portfolio.ts`; `siteUrl` is the single place the public address is written (sitemap uses it too; `public/robots.txt` must be updated by hand). Why: a domain change is one edit.
- Every route sets `staticData.sitemap` (true/false); `/sitemap.xml` is derived from the router via `src/lib/sitemap.ts`. Why: new pages make an explicit search-visibility decision.
