# Resume Studio Architecture RFC

Status: Draft

Date: 2026-07-02

## 1. Product Objective

Resume Studio is a local desktop application for managing, previewing, exporting, and publishing two resume variants: Portuguese and English.

The product should help maintain a polished, ATS-friendly resume while keeping personal data out of the public code repository. The MVP should generate:

- A Portuguese PDF resume.
- An English PDF resume.
- Portuguese and English JSON translation files compatible with the user's existing Next.js personal site.
- Simple local snapshots of published resume versions.

The app is local-first. It should work on Windows and, when possible, Linux.

## 2. MVP Non-Goals

The MVP will not include:

- Google Drive, Dropbox, OneDrive, or cloud sync.
- Automatic commits to the personal site repository.
- Automatic Next.js build or deploy.
- Multiple resume profiles tailored per job opening.
- Complex visual template customization.
- Drag-and-drop section ordering.
- Automated Word import.
- Resume diffing between published versions.
- Full encryption of local data.
- User accounts or authentication.
- A web-hosted version of the app.

The MVP may include manual migration from the current Word resume into structured JSON.

## 3. Recommended Stack

### Primary Recommendation

Use:

- Electron for the desktop shell.
- React for UI.
- MUI for interface components.
- TypeScript for application code.
- Zod for schema validation.
- Playwright or a Chromium-based print pipeline for PDF generation.
- JSON as the source data format.

This stack is recommended because it matches the maintainer's strongest experience: TypeScript, React, and MUI. It also keeps the preview, template rendering, site export, and PDF generation close to the same web technology stack.

### Alternatives Considered

Tauri is attractive because it can produce smaller binaries and has a strong security model, but it introduces Rust into the maintenance surface. That is not ideal for this project because the main goal is a simple, personally maintainable local application.

Java desktop, likely JavaFX, is viable because the maintainer knows Java. However, it would move the UI away from React/MUI and make the Next.js/JSON/template workflow less natural.

### Decision

Use Electron as the main desktop platform for the MVP.

## 4. Suggested Folder Structure

The public repository should contain code, schemas, templates, documentation, and fake examples only.

```txt
resume-builder/
  apps/
    desktop/
      src/
        main/
        preload/
        renderer/
  packages/
    resume-schema/
    resume-storage/
    resume-renderer/
    pdf-generator/
    site-exporter/
    validation/
  templates/
    default-a4/
      metadata.json
      print.css
      ResumeDocument.tsx
  examples/
    resume.pt.example.json
    resume.en.example.json
    site-base.pt.example.json
    site-base.en.example.json
  docs/
    architecture.md
```

Suggested responsibility split:

- `apps/desktop`: Electron shell, IPC boundaries, menus, local file selection, and React app composition.
- `packages/resume-schema`: TypeScript types and Zod schemas for resume files.
- `packages/resume-storage`: Reads and writes private data files from the configured data directory.
- `packages/resume-renderer`: Shared React resume templates for preview and PDF.
- `packages/pdf-generator`: Converts rendered resume HTML into A4 PDFs.
- `packages/site-exporter`: Produces Next.js translation JSON files from resume source data and site base files.
- `packages/validation`: Link validation, ATS checks, encoding checks, one-page checks, and PT/EN consistency warnings.
- `templates/default-a4`: The single ATS-friendly A4 template for the MVP.
- `examples`: Fake data only.

## 5. Resume Data Model

The MVP should use two separate resume source files:

```txt
resume.pt.json
resume.en.json
```

This allows each language to have its own tone, wording, and structure. The trade-off is that the two resumes can diverge accidentally. The app should therefore compare both files and warn about important differences.

The source model should be structured around resume concepts, not around the current site JSON shape.

Example shape:

```json
{
  "profile": {
    "name": "Guilherme Goncalves",
    "title": "Full Stack Developer",
    "role": "Software Developer",
    "summary": "Short professional summary.",
    "location": {
      "city": "Sao Paulo",
      "country": "Brazil"
    },
    "contacts": [
      {
        "kind": "email",
        "label": "name@example.com",
        "href": "mailto:name@example.com"
      },
      {
        "kind": "phone",
        "label": "+55 11 99999-9999",
        "href": "tel:+5511999999999"
      },
      {
        "kind": "github",
        "label": "github.com/example",
        "href": "https://github.com/example"
      }
    ]
  },
  "highlights": [
    {
      "id": "1",
      "icon": "GraduationCap",
      "text": "Postgraduate studies in Solution Architecture"
    }
  ],
  "experience": [
    {
      "id": "1",
      "company": "Company",
      "role": "Software Developer",
      "period": {
        "start": "2024",
        "end": null,
        "label": "2024 - Present"
      },
      "features": [],
      "contributions": [],
      "technologies": []
    }
  ],
  "education": [],
  "projects": [],
  "skills": [],
  "languages": [],
  "thesis": {
    "title": "",
    "description": "",
    "technologies": [],
    "results": [],
    "link": {
      "label": "",
      "href": ""
    }
  }
}
```

### Link Requirements

Links must be represented as structured objects in the source data.

Rules:

- Email links must use `mailto:`.
- Phone links must use `tel:`.
- External links must use `https://`.
- Link labels must be readable and useful.
- Labels such as `click here`, icon-only links, or empty labels should fail validation.
- The PDF must preserve clickable links.

These requirements exist because the final resume may be processed by ATS systems and should also remain usable by human recruiters.

## 6. Private Data Strategy

The repository is public, so real resume data must not be stored in it.

Use an environment variable to point the app to a private local data directory:

```txt
RESUME_BUILDER_DATA_DIR
```

Example Windows value:

```txt
C:\Users\<user>\Documents\resume-data
```

Example Linux value:

```txt
/home/<user>/resume-data
```

Suggested private directory structure:

```txt
resume-data/
  resume.pt.json
  resume.en.json
  site-base/
    pt.json
    en.json
  exports/
    resume.pt.pdf
    resume.en.pdf
    site/
      pt.json
      en.json
  published/
```

The app should fail clearly if `RESUME_BUILDER_DATA_DIR` is not configured. A future version may add a first-run folder picker, but the MVP can rely on the environment variable.

The public repository should also include defensive `.gitignore` entries for accidental local data placement:

```txt
data/
private/
exports/
published/
*.real.json
resume.pt.json
resume.en.json
```

## 7. PDF Generation Strategy

The PDF should be generated from the same React template used by preview.

Proposed pipeline:

```txt
resume.<locale>.json
  -> Zod validation
  -> React template
  -> static HTML
  -> Chromium print/PDF generation
  -> A4 PDF
```

Output files:

```txt
exports/resume.pt.pdf
exports/resume.en.pdf
```

PDF requirements:

- A4 page size.
- One page only.
- Text must remain selectable.
- Links must remain clickable.
- Contact links must use proper URI schemes.
- The PDF should not be a rasterized image.
- Print CSS should define margins, typography, page sizing, and overflow behavior.

The one-page requirement should be enforced by validation. Overflow should be treated as an error for PDF generation.

## 8. Preview Strategy

The preview must be faithful to the generated PDF.

The app should render the same `ResumeDocument` component used by the PDF generator. Styling should be shared through the same print-oriented CSS whenever possible.

Preview capabilities:

- Toggle between Portuguese and English.
- Show an A4 page frame.
- Indicate page overflow before export.
- Display clickable links.
- Run validation before export.
- Show warnings for PT/EN inconsistencies.

The preview should not be a separate approximation of the resume. If the preview and PDF diverge, the template architecture should be adjusted so both outputs share more rendering code.

## 9. Next.js Site Export Strategy

The personal site already uses full translation JSON files. The app should therefore export complete updated translation files, not partial fragments.

Inputs:

```txt
site-base/pt.json
site-base/en.json
resume.pt.json
resume.en.json
```

Outputs:

```txt
exports/site/pt.json
exports/site/en.json
```

The exporter should preserve unrelated site translation keys and update only resume-related paths.

Known paths to update:

```txt
home.hero.profile.name
home.hero.profile.title
home.hero.profile.description
home.hero.profile.location
home.hero.profile.role
home.hero.highlights

about.description
about.jobs
about.education
about.thesis
```

Known paths to preserve:

```txt
navigation
home.content
home.experience labels
home.skills labels
home.projects labels
home.contact labels
links
notFound
footer
github
youtube
common
```

The exporter should be implemented as a deterministic mapping layer. It should not require the desktop UI to know about every site translation key.

The app should also detect likely encoding problems before export, such as text containing common mojibake patterns. Keep these checks represented as escaped code points or ASCII descriptions in documentation and tests so the repository is less sensitive to terminal encoding:

```txt
U+00C3 followed by another visible character
U+00C2 followed by another visible character
misdecoded arrow sequences such as UTF-8 bytes for "->" or "right arrow" rendered as Latin-1 text
```

This protects against broken output where accented Portuguese text was decoded with the wrong character set.

## 10. Published Versioning Strategy

Day-to-day export should overwrite the current files:

```txt
exports/resume.pt.pdf
exports/resume.en.pdf
exports/site/pt.json
exports/site/en.json
```

Published history should be explicit and manual.

The UI should expose separate actions:

- Save draft.
- Export current files.
- Publish version.

`Publish version` should create an immutable local snapshot:

```txt
published/
  2026-07-02-1430/
    resume.pt.json
    resume.en.json
    resume.pt.pdf
    resume.en.pdf
    site.pt.json
    site.en.json
    manifest.json
```

Suggested manifest:

```json
{
  "createdAt": "2026-07-02T14:30:00-03:00",
  "note": "Initial published version",
  "template": "default-a4"
}
```

The MVP does not need diffs. It only needs enough metadata to list past versions and reopen or restore them later.

## 11. Future Extension Points

### Google Drive

A future sync module can mirror the private data directory to Google Drive or use Drive as a backup target. This should be added behind a storage interface so the MVP local filesystem storage does not need to be rewritten.

### Automatic Deploy

A future deploy integration can copy generated site files into the Next.js repository, commit them, and trigger deploy. This should remain outside the MVP because the current desired workflow is manual copy/paste.

### Job-Specific Resume Adaptation

A future version can support variants per job opening:

```txt
variants/
  backend-senior/
  frontend-senior/
  solution-architect/
```

This should not be added in the MVP because it increases data modeling and validation complexity.

### Encryption

A future version can encrypt private resume data at rest. This would require decisions about key storage, recovery, and cross-platform behavior. For the MVP, data remains outside the repo and may be protected by normal OS account security.

## 12. Technical Risks

### PDF and Preview Drift

If preview and PDF rendering use different paths, the preview may become misleading. Mitigation: share the same React document component and print CSS between preview and PDF.

### One-Page Overflow

Keeping two rich resumes to one A4 page may be difficult. Mitigation: add overflow detection and make overflow a blocking validation error.

### Clickable Link Preservation

Some PDF generation flows may lose links. Mitigation: test generated PDFs for link annotations and use normal HTML anchor tags in the rendered document.

### ATS Friendliness

Highly visual templates can hurt parsing. Mitigation: keep the MVP template conservative, text-first, and avoid using images or icons as the only source of meaning.

### Encoding Issues

The current pasted site JSON showed mojibake-like text. Mitigation: require UTF-8, detect suspicious characters, and block or warn before export.

### Public Data Leakage

Real resume data could accidentally be committed. Mitigation: keep data outside the repo, include `.gitignore` defense, and use fake examples in tests.

### Electron Security

Electron apps can become risky if Node access is exposed directly to the renderer. Mitigation: use a preload layer, narrow IPC APIs, context isolation, and no arbitrary file access from the React layer.

### Cross-Platform Packaging

Windows and Linux packaging may need platform-specific testing. Mitigation: keep filesystem paths configurable and avoid OS-specific assumptions outside the desktop shell.

## 13. Pending Questions

The following decisions remain open:

- Should the app fail if `RESUME_BUILDER_DATA_DIR` is missing, or should it provide a first-run folder picker in the MVP?
- What are the exact filenames used by the Next.js site for Portuguese and English translations?
- Should the exporter write `pt.json` and `en.json`, or locale-specific names such as `pt-BR.json` and `en-US.json`?
- Should phone numbers be shown in international format only?
- Which contact links should appear in the one-page PDF?
- Should project links appear in the PDF, the site export, or both?
- Should PT/EN consistency warnings require confirmation every time, or only when changed since the last confirmation?
- Should `Publish version` require a note, or should the note be optional?
- Should the app include a JSON editor escape hatch for fields not yet supported by the visual UI?
- What is the exact site schema for English translations?
- Should the app normalize strings to ASCII for URLs and labels, or preserve accents in visible labels?
- What should happen if the generated site JSON base file contains unrelated manual changes?
