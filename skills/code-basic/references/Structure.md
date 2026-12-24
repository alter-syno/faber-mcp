# Structure

```text
project/
  public/                 Web root (only this is served)
    index.html | index.php
    pages/
    assets/
      css/                tokens.css, main.css
      js/lib/             api.js, dom.js
      js/components/      modal.js, toast.js, form.js
      js/pages/           one script per page
      vendor/bootstrap/   only for offline Bootstrap
    api/v1/               thin PHP entry files
  src/                    Config/, Controllers/, Services/, Repositories/, Validators/
  components/             PHP partials (static sites: put JS components in public/assets/js/components)
  database/               schema.sql, app.sqlite (ignored by git)
  .env.example
  .gitignore
```

## Styling
- Plain CSS: design tokens in `tokens.css`, Grid and Flexbox, mobile first.
- Tailwind CDN: script in `<head>`; optional `tailwind.config` block after it. See the warning in SKILL.md.
- Bootstrap CDN: official Bootstrap 5 links with `integrity` and `crossorigin="anonymous"`.
- Bootstrap offline: local `bootstrap.min.css` and `bootstrap.bundle.min.js`; no external requests at all, including fonts and icons.

## UI
Labels on inputs, helpful placeholders, confirmation before delete or update, toast after actions, skeletons while loading, empty and error states, visible keyboard focus.
