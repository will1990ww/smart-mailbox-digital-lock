# Design System

A minimal style in the spirit of premium automotive websites: large photography, quiet type, two clear actions, nothing extra.

| Token | Value |
|---|---|
| Text | `#171a20` / secondary `#393c41` / muted `#5c5e62` |
| Surfaces | white, soft grey `#f4f4f4`, dark `#0d0f12` |
| Primary action | blue `#3e6ae1` · WhatsApp green `#1fa855` |
| Type | system UI font stack (zero download), weight 500 headings, 15px body |
| Radius | 4px buttons and inputs, 12px cards |
| Buttons | 40px high, minimum 264px wide in hero rows, 3px blue ring on selected options |

## Components
- **Panel:** full-viewport photo section; title at top, stats and two CTAs at the bottom; `theme: light|dark` switches the text and header colour.
- **Header:** transparent over panels and adapts to each panel's theme; turns solid over content. The slide-in drawer holds the full navigation.
- **Promise strip:** four commitments, stated once per page.
- **Product card:** image, code, name, price, digits, colours, Details + Add to order.
- **Configurator:** sticky product image (left), options panel (right), sticky price bar with "Send order".
- **Mobile bar:** Call · WhatsApp photo · Order (with cart count).

## Images
Hero images in `src/assets/img/hero/<name>-{768,1536}.webp`. The current five (lobby, digital, combination, night, mailroom) are AI-generated mood images (Microsoft Copilot). Replace them with your own photography at the same file names when available. Job and product photos must be real.

## Accessibility
Skip link, landmarks, one H1, visible focus rings, 44px tap targets, `aria-pressed` and `aria-expanded` states, live regions for estimates, Esc closes the menu, `prefers-reduced-motion` respected.
