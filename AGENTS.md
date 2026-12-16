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

- Homepage copy and card data live in `src/content/site.ts`; sections render from it. Why: content edits never touch layout code.
- One file per homepage section in `src/components/site/sections/`, composed in `src/routes/index.tsx`; shared pieces (Reveal, GlowCard, Counter, Magnetic) in `src/components/site/primitives.tsx`. Why: sections stay independent and easy to reorder.
- Animation variants and easing come from `src/lib/motion.ts` (framer-motion). Why: consistent motion across sections.
- Colors, glows, fonts and keyframes are tokens/utilities in `src/styles.css` (single dark neon theme); components use them, never raw colors. Accent classes come from the static maps in `src/components/site/accent.ts`. Why: Tailwind must see full class names.
- Timed or looping motion must respect `prefers-reduced-motion` and autoplay needs a visible pause control. Why: accessibility.
- The contact form has no backend yet and is labelled as a demo; do not show a success message until it really delivers. Why: no fake sends.
- 3D effects are hand-built with canvas 2D projection and CSS 3D transforms (`NeuralBackground`, `Tilt`, `HoloCore`), not a 3D library. Why: keeps the page light and safe to render on the server.
- Section-to-section jumps go through `SectionTransition` in `effects.tsx`, which handles every in-page `#` link; do not add per-link scroll handlers. Why: one transition, one place for focus and reduced-motion handling.
