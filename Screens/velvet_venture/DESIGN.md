# Design System Strategy: The Editorial Executive

## 1. Overview & Creative North Star
**The Creative North Star: "The Curated Professional"**
This design system rejects the rigid, cold structures of traditional corporate portfolios in favor of a "Pinterest Modern" editorial aesthetic. It is designed to feel like a high-end digital lookbook—sophisticated enough for a boardroom, yet vibrant enough to reflect a unique personal brand. 

The system moves beyond the "template" look by utilizing **intentional asymmetry** (e.g., offset image galleries), **layered depth** (glassmorphism), and a **high-contrast typography scale** that pits an authoritative serif against a technical, ultra-clean sans-serif. The result is an interface that feels "collected" rather than "constructed."

---

## 2. Colors & Surface Philosophy
The palette balances the softness of business-casual pastels with the authoritative depth of professional navy.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections. Boundaries must be established through:
1.  **Background Color Shifts:** Use `surface-container-low` (#edf4ff) sections sitting on a `surface` (#f7f9ff) background.
2.  **Tonal Transitions:** Define areas using subtle shifts between `surface-container` tiers rather than a physical line.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of vellum or fine linen.
- **Base Layer:** `surface` (#f7f9ff).
- **Secondary Sectioning:** `surface-container-low` (#edf4ff).
- **Interactive Cards:** `surface-container-lowest` (#ffffff) for maximum "pop" and perceived elevation.
- **Accent Containers:** Use `primary-container` (#feaab6) for high-interest callouts.

### The "Glass & Gradient" Rule
To achieve the "Pinterest Modern" vibe, use **Glassmorphism** for floating navigation and overlay modals. Use `surface` at 70% opacity with a `20px` backdrop-blur. 
- **Signature Texture:** For hero backgrounds and primary CTAs, use a subtle linear gradient (45°) from `primary` (#8d4b56) to `primary-container` (#feaab6). This adds "soul" and prevents the flat-design fatigue common in junior portfolios.

---

## 3. Typography
The typography is a dialogue between tradition (the serif) and modern efficiency (the sans-serif).

*   **Headings (notoSerif):** Headings use `display-lg` through `headline-sm`. This typeface provides the "Business Student" authority. Always use `on-surface` (#063555) for headings to maintain professional weight.
*   **Body & Labels (manrope):** All functional text uses `manrope`. Use `body-lg` for introductory paragraphs to maintain an editorial feel. 
*   **The Hierarchy Play:** Use `display-lg` (3.5rem) for hero statements, but pair it immediately with `label-md` (0.75rem) in all-caps with 10% letter spacing for a high-fashion, "curated" look.

---

## 4. Elevation & Depth
Depth is achieved through **Tonal Layering** rather than structural geometry.

*   **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section. This creates a soft, natural lift that mimics the way light hits physical paper.
*   **Ambient Shadows:** For "floating" elements like primary buttons or profile cards, use a custom shadow: 
    *   `y: 12px, blur: 24px, color: rgba(6, 53, 85, 0.06)` 
    *   *Note: Never use pure black shadows. Always tint the shadow with the `on-surface` (#063555) color.*
*   **The "Ghost Border":** If a container requires a border for accessibility, use `outline-variant` (#91b5dc) at **15% opacity**. It should be felt, not seen.
*   **Glassmorphism Depth:** Use `surface-bright` (#f7f9ff) at 60% opacity with a `1px` inner-stroke of `surface-container-lowest` (#ffffff) at 30% opacity to simulate the edge of a glass pane.

---

## 5. Components

### Buttons
- **Primary:** Gradient background (`primary` to `primary-container`). `Rounded-full` (9999px). No border. Typography: `title-sm` (manrope, semibold).
- **Secondary:** Surface-only. Background: `secondary-container` (#dcedff). Text: `on-secondary-container`. `Rounded-lg` (1rem).
- **Tertiary:** Text-link style using `primary` (#8d4b56). Underline only on hover.

### Cards & Layouts
- **The "No-Divider" Rule:** Forbid 1px dividers. Separate content using `spacing-8` (2.75rem) or by alternating background tones (`surface-container-lowest` cards on a `surface-container` background).
- **Image Containers:** Always use `rounded-xl` (1.5rem) for images. To break the grid, allow images to "break out" of their containers by `spacing-4` (1.4rem).

### Inputs & Fields
- **Text Inputs:** Use `surface-container-low` (#edf4ff) as the fill. No border unless focused. Upon focus, use a `2px` stroke of `primary-fixed` (#feaab6).
- **Chips:** Use `tertiary-container` (#e6e6fa) with `on-tertiary-container` text for a "lavender" professional accent. `Rounded-md` (0.75rem).

### Navigation (The Glass Bar)
- **Floating Header:** A centered, floating pill-shaped bar. `Rounded-full`. Background: `surface` at 80% opacity with `backdrop-blur: 12px`. This keeps the "Pinterest" lightness while staying functional.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use asymmetrical margins. For example, a left-aligned heading with a right-aligned descriptive paragraph.
*   **Do** lean into white space. If a section feels crowded, use `spacing-16` (5.5rem) instead of adding a border.
*   **Do** use high-quality, professional photography with a consistent warm-toned filter to match the `rose gold` and `lavender` accents.

### Don't:
*   **Don't** use 100% black (#000000) for text. Use `on-surface` (#063555) for a sophisticated, deep navy contrast.
*   **Don't** use sharp corners. Every element should have a minimum of `rounded-sm` (0.25rem), but favor `rounded-lg` (1rem) for most containers.
*   **Don't** use standard "drop shadows" from software defaults. They are too heavy and muddy for this editorial system.