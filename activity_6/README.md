# Boutique Club

A premium fashion boutique landing page built for a classroom assignment on **HTML5, Tailwind CSS and custom CSS**.

## Technology stack

- HTML5 (semantic elements)
- Tailwind CSS via the official browser CDN (the only `<script>` in the project)
- Custom CSS in `styles/style.css`
- Font Awesome 6 Free (CDN stylesheet)
- Google Fonts: Bodoni Moda and Jost

## No JavaScript

**No custom JavaScript is used.** There are no `.js` files, no inline event handlers and no frameworks. The mobile menu uses `<details>/<summary>`, wishlist hearts use a hidden checkbox with `:checked`, and all animation is CSS.

## Folder structure

```text
Boutique_Club/
├── index.html
├── styles/style.css
├── assets/images/        (empty, see "Images" below)
├── README.md
└── Assignment Notes.md
```

## How to open

Unzip the folder and open `index.html` in a browser. An internet connection is needed for the CDN resources and images.

## External dependencies

Tailwind CDN, Font Awesome (cdnjs), Google Fonts, Pexels image CDN.

## Images: important, please read

The environment this project was built in could not reach Pexels to download files, so **images are NOT yet local and not yet optimized to WebP**. They currently load from Pexels' CDN (`images.pexels.com`) with `srcset` at 500/900/1400 px. I also could not view the photos, so crops (`object-position`) are untested against the actual subjects; adjust `.pos-top` and `.hero-img` in the CSS if a face is cut off.

To finish the assignment requirement:

1. Open each photo's page on pexels.com using the IDs below and download a medium size.
2. Convert to WebP (for example with Squoosh) and save in `assets/images/`.
3. Replace the matching `https://images.pexels.com/...` URLs in `index.html` with `assets/images/<name>.webp`.

| Pexels photo ID                        | Used for                        |
| -------------------------------------- | ------------------------------- |
| 11414399                               | Hero                            |
| 11414398, 11414397, 11414396, 11414395 | New arrivals                    |
| 11414346                               | Womenswear collection           |
| 4861339                                | Menswear collection             |
| 10844828                               | Accessories tiles               |
| 11414347                               | Beauty tiles and beauty feature |
| 17459717                               | Editorial feature               |
| 11414393, 11414394, 17459703, 10844825 | Curated edit                    |
| 11414345                               | City details tile               |

Known weak spots: the set is mostly women's fashion by a few photographers, and there are no true accessory, handbag or male-model editorial shots. Replace those slots with better Pexels picks (menswear, leather bag, jewelry).

Photos are by Pexels contributors (including Jirzo_nez, cottonbro studio). Pexels attribution is appreciated; see https://www.pexels.com/license/.

## Responsive features

Mobile-first Tailwind layouts, `clamp()` fluid headings, stacked editorial sections on mobile, 2-column product grid on phones, 4 columns on desktop.

## CSS-only interactions

Underline-reveal nav, details/summary mobile menu, hover image zoom, quick-view reveal, checkbox wishlist heart, button fill transitions, hero entrance animation, rotating sale badge, custom scrollbar and focus rings, `prefers-reduced-motion` support.

## Demo content

Products, prices and the newsletter form are illustrative. The form does not send or store anything.
