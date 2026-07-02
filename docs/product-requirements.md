# Resume Studio MVP Product Requirements

Status: Draft

Date: 2026-07-02

## 1. Objective

Resume Studio is a local desktop application for maintaining two resume versions, Portuguese and English, from structured source data.

The MVP must let the maintainer recreate or import the current Word resume, edit both languages, generate an automatic translation draft for review, preview the final resume, export one-page A4 PDFs, publish immutable local versions, generate files for the existing Next.js site, and keep personal data outside the public repository.

## 2. MVP Scope

The MVP includes:

- Local desktop app for Windows, with Linux compatibility as a design constraint.
- Private data directory configured by `RESUME_BUILDER_DATA_DIR`.
- Structured resume source files:
  - `resume.pt.json`
  - `resume.en.json`
- Manual recreation of the current Word resume into structured fields.
- Optional import helper for Word content if practical, but manual recreation is acceptable for MVP.
- Visual editing for PT-BR and EN resume data.
- Automatic translation draft generation from one language to the other.
- Explicit review flow before translated content is accepted.
- Faithful preview of the one-page A4 resume.
- Generation of:
  - `resume.pt.pdf`
  - `resume.en.pdf`
- Simple immutable published versions.
- Generation of complete Next.js translation JSON files from site base files.
- Validation for:
  - required fields;
  - link formats;
  - clickable PDF links;
  - one-page overflow;
  - suspicious encoding issues;
  - PT/EN structural inconsistencies.
- Confirmation flow for warnings that do not fully block export.

## 3. Out of Scope

The MVP does not include:

- Google Drive, OneDrive, Dropbox, or cloud sync.
- Automatic commit, build, or deploy for the Next.js site.
- Multiple resume variants per job opening.
- Complex template customization.
- Multiple PDF templates.
- Drag-and-drop section ordering.
- Full Word round-trip editing.
- Perfect automatic Word parsing.
- Resume diffing between published versions.
- Full local encryption.
- User accounts.
- Hosted web app.
- Collaboration features.
- Cover letter generation.

## 4. Required Screens

### 4.1 First Run / Data Directory Screen

Purpose:

Configure or validate the private data directory.

Required behavior:

- Read `RESUME_BUILDER_DATA_DIR`.
- Show the resolved data directory.
- Warn if it is missing.
- Warn if required files do not exist.
- Provide clear instructions to create the initial private data files.

MVP note:

The app may fail clearly when the environment variable is missing. A folder picker can be added later.

### 4.2 Resume Source Setup Screen

Purpose:

Help the maintainer recreate or import the current Word resume into structured data.

Required behavior:

- Provide a clear path for manual recreation.
- Allow copying content from the Word resume into structured fields.
- Show which required sections are complete or incomplete.
- Support saving partial progress.

Optional MVP behavior:

- Accept pasted text extracted from Word and help split it into candidate sections.

### 4.3 Editor Screen

Purpose:

Edit the structured resume source.

Required behavior:

- Switch between PT-BR and EN.
- Edit profile data.
- Edit contacts.
- Edit professional experience.
- Edit education.
- Edit skills.
- Edit projects or thesis/research if present.
- Edit links as label plus href, not as plain text only.
- Save draft without publishing.

Sections may have a fixed order in the MVP.

### 4.4 Translation Review Screen

Purpose:

Generate and review translated content before accepting it.

Required behavior:

- Choose source language.
- Generate translation draft into the target language.
- Show original and translated fields side by side.
- Allow accepting, editing, or rejecting each translated field.
- Prevent silent overwrite of reviewed target content.
- Mark translated content as pending review until accepted.

Open decision:

The translation provider is not decided yet. It may be an external API, local model, or manual paste-assisted workflow. Any API key must stay outside the repo.

### 4.5 Preview Screen

Purpose:

Show a faithful representation of the generated PDF.

Required behavior:

- Toggle PT-BR and EN preview.
- Render A4 page frame.
- Show one-page overflow status.
- Show clickable links.
- Display validation errors and warnings.
- Block PDF generation when critical errors exist.
- Allow proceeding with non-critical PT/EN warnings only after explicit confirmation.

### 4.6 Export Screen

Purpose:

Generate current PDFs and Next.js site files.

Required behavior:

- Generate `exports/resume.pt.pdf`.
- Generate `exports/resume.en.pdf`.
- Generate `exports/site/pt.json`.
- Generate `exports/site/en.json`.
- Overwrite current export files.
- Show output paths after export.
- Show export validation result.

### 4.7 Published Versions Screen

Purpose:

Track immutable published resume snapshots.

Required behavior:

- List published versions.
- Show created date.
- Show optional note.
- Open exported PDF paths.
- Create a new published version from current validated exports.

Optional later behavior:

- Restore a published version as current draft.

## 5. Main Flow

1. User configures `RESUME_BUILDER_DATA_DIR`.
2. App loads or initializes private resume files.
3. User recreates the current Word resume in structured fields.
4. User edits PT-BR resume.
5. User generates EN translation draft.
6. User reviews and accepts or edits translated fields.
7. User opens preview.
8. App validates data, links, encoding, PT/EN consistency, and one-page layout.
9. User fixes blocking errors.
10. User explicitly confirms non-blocking warnings if needed.
11. User exports current PDFs and site files.
12. User copies generated site JSON files into the Next.js project manually.
13. User publishes an immutable version when the resume is ready to preserve.

## 6. Minimum Data Model

The MVP should support two separate files with the same schema:

```txt
resume.pt.json
resume.en.json
```

Minimum source shape:

```json
{
  "profile": {
    "name": "",
    "title": "",
    "role": "",
    "summary": "",
    "location": {
      "city": "",
      "country": ""
    },
    "contacts": [
      {
        "kind": "email",
        "label": "",
        "href": ""
      }
    ]
  },
  "highlights": [],
  "experience": [
    {
      "id": "",
      "company": "",
      "role": "",
      "period": {
        "start": "",
        "end": null,
        "label": ""
      },
      "features": [],
      "contributions": [],
      "technologies": []
    }
  ],
  "education": [
    {
      "id": "",
      "institution": "",
      "degree": "",
      "period": "",
      "technologies": []
    }
  ],
  "skills": [],
  "projects": [],
  "thesis": {
    "title": "",
    "description": "",
    "technologies": [],
    "results": [],
    "link": {
      "label": "",
      "href": ""
    }
  },
  "metadata": {
    "schemaVersion": 1,
    "updatedAt": ""
  }
}
```

Minimum contact link rules:

- `email` uses `mailto:`.
- `phone` uses `tel:`.
- `github`, `linkedin`, `portfolio`, and other external links use `https://`.
- `label` must be human-readable.
- PDF rendering must preserve the hyperlink.

Minimum translation state:

```json
{
  "translation": {
    "sourceLocale": "pt-BR",
    "targetLocale": "en",
    "status": "draft | reviewed",
    "updatedAt": ""
  }
}
```

This state may live globally or per field. Per-field state is better for review quality, but global state is simpler for the MVP.

## 7. Acceptance Criteria

### 7.1 Private Data

- The app reads resume data from `RESUME_BUILDER_DATA_DIR`.
- Real resume files are not required inside the public repo.
- Generated PDFs and site files are written outside the public repo by default.
- Example data in the repo is fake.

### 7.2 Word Recreation / Import

- The user can recreate the current Word resume in structured fields.
- The user can save partial progress.
- The user can reach a complete structured PT-BR resume without editing code.

### 7.3 Editing

- The user can edit PT-BR and EN data separately.
- Required fields are validated.
- Links are edited as label plus href.

### 7.4 Translation

- The user can generate a translation draft from PT-BR to EN or EN to PT-BR.
- Generated content does not silently overwrite reviewed content.
- The user can review, edit, accept, or reject translated fields.
- The app clearly marks unreviewed translated content.

### 7.5 Preview

- The preview shows the selected locale.
- The preview uses the same template path as PDF generation.
- The preview indicates whether the resume fits on one A4 page.
- Links are visible with readable labels.

### 7.6 PDF Export

- The app generates PT-BR and EN PDFs.
- PDFs are A4.
- PDFs are one page each.
- Text is selectable.
- Links are clickable.
- Email uses `mailto:`.
- Phone uses `tel:`.
- External links use `https://`.

### 7.7 Site Export

- The app reads base translation files from `site-base/`.
- The app writes complete updated translation files to `exports/site/`.
- Non-resume translation keys are preserved.
- Resume-related site fields are updated from structured source data.

### 7.8 Published Versions

- The user can publish an immutable version.
- Published version contains source JSON, generated PDFs, site JSON files, and a manifest.
- Existing published versions are not modified by normal export.

### 7.9 Warnings and Errors

- Blocking errors prevent export.
- PT/EN structural differences are warnings.
- Warnings require explicit confirmation before export or publish.
- Encoding warnings are shown when suspicious mojibake patterns are detected.

## 8. Technical Backlog

Recommended execution order:

1. Create documentation baseline:
   - `README.md`
   - `docs/product-requirements.md`
   - update `docs/architecture.md` if needed
   - `docs/data-model.md`
   - `docs/site-export.md`

2. Scaffold workspace:
   - package manager configuration;
   - Electron app shell;
   - React renderer;
   - MUI setup;
   - TypeScript configuration.

3. Define private data contract:
   - `RESUME_BUILDER_DATA_DIR` resolution;
   - private directory layout;
   - safe startup errors;
   - fake example files.

4. Define schema and validation:
   - resume schema;
   - site base schema assumptions;
   - contact link validation;
   - PT/EN consistency warnings;
   - encoding checks.

5. Build storage layer:
   - read/write resume source files;
   - save draft;
   - avoid writes inside repo by default;
   - create missing private directories when appropriate.

6. Build editor MVP:
   - profile editor;
   - contact editor;
   - experience editor;
   - education editor;
   - skills editor;
   - thesis/project editor if present;
   - locale switcher.

7. Build Word recreation workflow:
   - guided manual entry;
   - section completion status;
   - optional pasted text staging area.

8. Build translation review workflow:
   - provider abstraction;
   - translation draft generation;
   - side-by-side review;
   - accept/edit/reject actions;
   - reviewed status.

9. Build resume renderer:
   - `default-a4` template;
   - ATS-friendly layout;
   - shared print styles;
   - link rendering.

10. Build preview:
    - A4 frame;
    - PT-BR/EN toggle;
    - validation panel;
    - overflow detection.

11. Build PDF generation:
    - render HTML;
    - generate A4 PDF;
    - verify one-page output;
    - preserve clickable links.

12. Build site exporter:
    - read full base translation files;
    - update known resume paths;
    - preserve unrelated keys;
    - write complete output files.

13. Build export screen:
    - run validation;
    - generate both PDFs;
    - generate both site JSON files;
    - overwrite current exports;
    - show output paths.

14. Build published versions:
    - create immutable snapshot;
    - write manifest;
    - list published versions;
    - open generated artifacts.

15. Add security guardrails:
    - `.gitignore` entries;
    - repository leakage checks;
    - Electron IPC boundaries;
    - no direct arbitrary filesystem access from renderer.

16. Add verification workflow:
    - schema tests;
    - exporter tests with fake site JSON;
    - PDF smoke test;
    - link validation tests;
    - encoding warning tests.

17. Polish MVP UX:
    - empty states;
    - validation messages;
    - confirmation dialogs;
    - clear export success/failure states.

## 9. Open Questions

- Which translation provider should be used for automatic translation drafts?
- Should translation review state be global or per field in the MVP?
- Should the MVP support EN to PT-BR translation, or only PT-BR to EN?
- Should Word import be limited to copy/paste assisted recreation, or should `.docx` parsing be attempted?
- Should `Publish version` require a note?
- What exact locale filenames should be generated for the Next.js site?
- Which contact links are mandatory in the one-page PDF?
- Should project links appear in the PDF, the site export, or both?

