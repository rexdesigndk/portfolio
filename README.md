# Portfolio
GitHub Pages publishes the static homepage from main. The workflow renders src/homepage.mjs, src/style.css and src/navigation.js using Node 22. No dependency installation or custom domain is required.

## First deployment
Create an empty GitHub repository. Push main, then open Settings > Pages and choose GitHub Actions under Source. Run Publish portfolio from Actions if the first push ran before Pages was enabled. The successful deployment shows the live address.

## Editing
Edit src/homepage.mjs for content and src/style.css for styles. Run node standalone.mjs to preview dist/index.html. Commit and push to main to publish. Only dist goes to Pages. The Astro entry is for optional local development.

## Layout
Use grid-4 inside the content area. The sidebar is independent.
Use span-1 through span-4 on children. Add tablet-full to span the entire width at 1100px and below, or mobile-full at 699px and below.
Use gap-4, gap-8, gap-16, gap-24, gap-32, gap-48, gap-56, gap-64, gap-80 or gap-100.
Override one axis with --row-gap or --column-gap. Use the same tokens for padding and margins, e.g. padding: var(--space-32).

<section class="grid-4 gap-16" style="--row-gap:var(--space-24)">
  <h2 class="span-1 mobile-full">Challenge</h2>
  <p class="span-3 mobile-full">Project summary</p>
  <div class="span-2 tablet-full">First visual</div>
  <div class="span-2 tablet-full">Second visual</div>
  <div class="span-4">Full width</div>
</section>

