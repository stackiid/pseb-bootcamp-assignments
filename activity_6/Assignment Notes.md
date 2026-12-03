# Assignment Notes: Boutique Club

## Q1. Introduction to Tailwind CSS

Tailwind CSS is a **utility-first** CSS framework. Instead of writing a custom class for every component, you compose small single-purpose classes directly in HTML.

```html
<a class="inline-flex items-center gap-3 px-6 py-4 bg-black text-white"
  >Shop now</a
>
```

In this project Tailwind handles layout (`grid`, `flex`), spacing, sizing, responsive behaviour and visibility directly in `index.html`.

## Q2. Why do we use Tailwind CSS?

- **Faster development:** no switching between files to style a block.
- **Consistent design:** spacing and sizing come from a fixed scale.
- **Responsive utilities:** prefixes like `md:` and `lg:` change layouts per screen.
- **Reusable conventions:** the same class names mean the same thing everywhere.
- **Easier maintenance:** styles live with the markup, so removing an element removes its styles.
- **Customization:** arbitrary values such as `text-[clamp(...)]` fit one-off designs.
- **Custom CSS complements it:** `styles/style.css` holds the brand tokens, animations, hover effects, scrollbar and form styling that are awkward as utilities.

## Q3. Breakpoints

| Prefix | Minimum width |
| ------ | ------------: |
| sm     |         640px |
| md     |         768px |
| lg     |        1024px |
| xl     |        1280px |
| 2xl    |        1536px |

Tailwind is **mobile-first**: unprefixed classes apply to all sizes, and prefixed classes apply from that width up. Example from this project: the product grid uses `grid-cols-2 lg:grid-cols-4`, so phones show 2 columns and screens 1024px and wider show 4. The desktop navigation is `hidden lg:block` while the mobile menu is `lg:hidden`.

## Q4. Screenshots of banners

Screenshots have **not** been captured; you need to take them. Open `index.html`, press F12, enable device toolbar and capture:

1. Hero campaign banner at 1440 x 900.
2. Collection banners (`#collections`) at 1440 x 900.
3. Promotional sale banner (`#sale`) at 1440 x 900.
4. Mobile hero at 390 x 844.
5. Mobile collections at 390 x 844.

Use the browser's "Capture screenshot" command (DevTools command menu) for each.

## Concepts used

- **HTML:** header, nav, main, section, article, figure/figcaption, form, footer; heading hierarchy, alt text, labels.
- **Tailwind:** flex, grid, spacing, typography, responsive prefixes, aspect ratios, arbitrary values.
- **Custom CSS:** variables, pseudo-elements, keyframes, `:checked` and `:focus-visible`, backdrop blur, scrollbar styling, reduced-motion.
- **Why no JavaScript:** the assignment focuses on HTML and CSS, so interactions use native HTML and CSS only.
- **Image optimization:** smaller WebP files and `srcset` load faster; this project still needs the images downloaded locally (see README).
