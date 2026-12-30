# Case studies

Run node standalone.mjs to build dist. Preview the local example at preview-continia.html. This noindex URL is public and unlinked. Keep sensitive content out of the repo.

## Storyblok
In an EU space create a cases folder. Create a case_study content type with title (text), summary (textarea) and body (bloks). Allow these nestable components in body.

- narrative uses heading (text) and text (textarea).
- media uses asset (single image or MP4 asset), alt (text) and caption (optional text).
- pair uses items (bloks, exactly two media blocks).
- split uses the narrative and media fields together.
- results uses value, label, second_value and second_label (text).

Use the exact project name from src/homepage.mjs as the story name. Use lowercase hyphenated slugs. See src/continia.json for a local example. Replace local asset paths with Storyblok assets in the CMS.

The build reads published stories only when STORYBLOK_TOKEN is provided to the Node process. Pass a public delivery token through the build environment. Do not commit credentials. Rebuild to publish changes. The case preview updates from the Visual Editor. The scheduled build checks published content hourly.

## Adding sections

Open a case study and add or reorder blocks in Body. Results always appear below the introduction in the sidebar. Use Featured result for a number in the main column.

- Section intro adds a large heading and a paragraph.
- Project details takes one field per line, for example Role | Product Designer.
- Numbered list and Bullet list take one item per line.
- Two text columns pairs headings and paragraphs.
- Quote includes an optional credit.
- Media left, text right reverses the existing split layout.
- Media gallery accepts individual media blocks. Choose equal widths, wide left, wide right, three columns or a stack. Add separate galleries for rows with different proportions.

Run Install Storyblok case blocks in GitHub Actions to install missing components and extend the case body allowlist. It does not change stories.
