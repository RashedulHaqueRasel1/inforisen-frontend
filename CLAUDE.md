# Frontend Design Engineering Rules

0. FIGMA IS THE SOURCE OF TRUTH:
- The goal is a pixel-accurate build of the Figma "Home" frame (file `PvBDu6nYBU62bTYhy5ZVjs`). Before changing a section, read its node with the Figma MCP (`get_design_context`, `get_screenshot`). Node ids are in `./DESIGN.md`.
- If a rule below conflicts with the Figma design, follow Figma.

1. DESIGN SYSTEM GROUNDING:
- Always read `./DESIGN.md` before creating or modifying any UI component.
- Strictly use the exact hex colors, typography scale, spacing, border radius and shadow tokens defined in `./DESIGN.md`.

2. ANTI-SLOP GOVERNANCE (impeccable, design-taste-frontend skills):
- Never use generic purple-to-blue gradient text headlines.
- Never place emoji icon tiles above feature headings; use clean SVG icons instead.
- Use `/impeccable audit` and `/impeccable polish` to review components, typography and background layers.

3. UX & ACCESSIBILITY AUDIT (web-design-guidelines skill):
- Every interactive button or close icon has a minimum hit target of 24x24px (44x44px on mobile touch targets).
- Never disable browser zoom (`user-scalable=no` or `maximum-scale=1` is forbidden).
- Every async form submission or action button shows an explicit loading spinner while pending.

4. CLOSED-LOOP BROWSER QA (Playwright MCP):
- After building or updating any page, open the localhost URL with Playwright MCP.
- Click interactive buttons, take a real screenshot, compare it to the Figma screenshot of the same section, check that no button or CTA overflows its card or overlaps text, and fix visual bugs before finishing.
