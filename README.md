# ZEST Citrus Water

ZEST is a five-page Y2K-inspired showcase for a fictional citrus water brand. The homepage flavor picker updates the product photo, tasting notes, and accent color. The lineup links to individual pages for Electric Lime, Orange Rush, and Blue Razz.

[View the live site](https://satellaemilia.github.io/zest-citrus-water/)

## Run locally

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To run the production build, use `npm run build` followed by `npm start`.

Next.js serves the page and optimizes the photography. Tailwind CSS handles layout, GSAP ScrollTrigger handles scroll effects, and Framer Motion transitions between the flavors. React Three Fiber draws decorative glints alongside the photos.

## GitHub Pages

Set `NEXT_PUBLIC_BASE_PATH` to `/zest-citrus-water` when running `npm run build` for GitHub Pages. This produces a static site in `out/` with the URLs set for the repository subpath. Publish the contents of `out/` to the root of the `gh-pages` branch, including `.nojekyll`.

## Campaign artwork

The built-in image generation tool produced the artwork. The source prompts used glossy early-2000s beverage advertising, chilled clear PET bottles, colored screw caps, italic ZEST labels, direct flash, and freeze-frame splashes.

| Asset in `public/images/` | Art direction |
| --- | --- |
| `zest-electric-lime.webp` | Wide cobalt hero with one diagonal lime bottle on the right and negative space for the title on the left. |
| `zest-lineup.webp` | Three bottles on reflective ice against deep electric blue. |
| `flavor-electric-lime.webp` | A lime bottle and cut lime in a green studio. |
| `flavor-orange-rush.webp` | An orange bottle and fresh orange half against a tangerine backdrop. |
| `flavor-blue-razz.webp` | A cyan bottle, raspberries, and cut lemon against an electric blue backdrop. |
