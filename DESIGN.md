# Design

Chosen direction (locked by the user): keep the current look. Warm off-white, one teal accent, light only, system font stack.

## Color (apps/web/src/styles/global.css)
- paper #faf7f2 page; card #ffffff; ink #1f2430 text; muted #4d5566 secondary text
- line #ddd6c8 borders; accent #0b5d56 (links, buttons, focus, hover border); tint #e6f1ee (code, table heads, prompt box)
- No dark mode.

## Type
System sans stack. Body 1.125rem, line-height 1.6. Headings bold, balanced, line-height 1.2. h1 text-4xl, h2 text-2xl. Prose max 65ch.

## Layout
Single column, max-w-3xl, px-4. Cards are full-width links: rounded-xl, 1px line border, white, min-height 48px, hover border turns accent. Home choices are larger (rounded-2xl, 2px border).

## Components
- Next (apps/web/src/components/Next.astro): "What to do next" list, closes every content page.
- CopyPrompt: "Tell your agent" box, tint background, 2px accent border, large copy button, polite status text.
- Base layout: skip link, brand link, main, education-only disclaimer footer.

## Focus and motion
3px accent focus ring. Motion is minimal and off under prefers-reduced-motion.
