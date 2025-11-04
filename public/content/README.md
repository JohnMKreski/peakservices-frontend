# Content JSON Guide

This folder contains editable JSON files for static page content.

- Base URL at runtime: `/content/...`
- Files live in this repo under `public/content/...` and are copied as static assets.

## JSON shape

Each page JSON should follow this structure:

```
{
  "title": "Page Title",
  "paragraphs": [
    "First paragraph.",
    "Second paragraph."
  ]
}
```

- `title`: Shown as the page heading
- `paragraphs`: Rendered in order as <p> elements

### Special: Geek services page

The Geek services page supports a structured JSON format. It can be either the direct object or wrapped under a top-level `services` key:

```
{
  "services": {
    "title": "...",
    "intro": "...",
    "categories": [
      { "name": "Category", "items": ["Item 1", "Item 2"] }
    ],
    "experience": [
      { "role": "...", "company": "...", "bullets": ["..."] }
    ],
    "packages": [
      { "name": "...", "summary": "...", "startingPrice": null }
    ],
    "cta": "..."
  }
}
```

### Special: Geek work page

The Geek work page supports a structured JSON format. It can be either the direct object or wrapped under a top-level `work` key:

```
{
  "work": {
    "title": "...",
    "intro": "...",
    "examples": [ { "name": "...", "summary": "..." } ],
    "focusAreas": ["..."],
    "process": [ { "name": "...", "summary": "..." } ],
    "cta": "..."
  }
}
```

## Sections and pages

- Geek content files: `public/content/geek/{about,services,work}.json`
  - Served from: `/content/geek/about.json`, `/content/geek/services.json`, `/content/geek/work.json`
- Productions content files: `public/content/productions/{about,services,work}.json`
  - Served from: `/content/productions/about.json`, `/content/productions/services.json`, `/content/productions/work.json`

Landing pages use `index.json` in each section folder:

- Geek landing: `public/content/geek/index.json` → `/content/geek/index.json`
- Productions landing: `public/content/productions/index.json` → `/content/productions/index.json`

## Adding a new page

1. Create a JSON file under the appropriate folder. Example for Geek FAQ:
   - File: `public/content/geek/faq.json`
   - URL: `/content/geek/faq.json`
2. Add a route and component (or reuse an existing one) that calls `ContentService.get('geek', 'faq')` (you may add the new key to the service type union or overload).
3. Render it with the async pipe in the template.

## Notes

- During development (`npm start`), edits to JSON files are served immediately.
- On 404/missing files, the app shows a friendly placeholder (configured in `ContentService`) and a small banner indicating placeholder content is displayed.
- Keep content concise; longer/complex structures can be supported later if needed (lists, CTAs, images).
