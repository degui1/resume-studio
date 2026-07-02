# Resume Studio Documentation Strategy

Status: Draft

Date: 2026-07-02

## Goal

Keep Resume Studio documentation simple, useful, and close to the project. Each document should have a clear job, a known audience, and an explicit update trigger.

The documentation should avoid becoming a second implementation. It should explain decisions, product intent, data contracts, security boundaries, and operating flows that are expensive to rediscover later.

## Proposed Documentation Structure

```txt
README.md
docs/
  architecture.md
  product-requirements.md
  security.md
  data-model.md
  agents.md
  site-export.md
  release-flow.md
  decisions/
    ADR-0001-stack.md
```

## Recommended Creation Order

1. `README.md`
2. `docs/product-requirements.md`
3. `docs/architecture.md`
4. `docs/data-model.md`
5. `docs/site-export.md`
6. `docs/security.md`
7. `docs/release-flow.md`
8. `docs/agents.md`
9. `docs/decisions/ADR-0001-stack.md`

Rationale:

- Start with product framing so the repo is understandable from the outside.
- Define requirements before refining technical details.
- Keep architecture aligned with the product requirements.
- Define the data model before site export and validation details.
- Document security once storage, export, and Electron boundaries are clear.
- Document release flow once export and publish behavior are stable.
- Document agent guidance after conventions exist.
- Capture ADRs after decisions are concrete enough to preserve.

## Document Plans

### README.md

Objective:

Provide the public entry point for the repository. Explain what Resume Studio is, what it does, what it does not do yet, and how a developer should orient themselves.

Audience:

- The maintainer.
- Future contributors.
- Recruiters or visitors who find the public repo.
- AI coding agents entering the repo cold.

Suggested index:

- Project overview.
- MVP scope.
- Privacy note.
- Current status.
- Tech stack summary.
- Repository structure.
- Local development quickstart.
- Documentation map.
- License.

When to update:

- When the project status changes.
- When setup commands change.
- When the folder structure changes.
- When major MVP scope changes.
- When new important docs are added.

### docs/architecture.md

Objective:

Describe the high-level architecture and durable technical choices for Resume Studio.

Audience:

- The maintainer.
- Future contributors.
- AI coding agents making larger changes.

Suggested index:

- Product objective.
- MVP non-goals.
- Stack recommendation.
- Folder structure.
- Module responsibilities.
- Data flow.
- PDF and preview architecture.
- Site export architecture.
- Published versioning.
- Extension points.
- Technical risks.
- Pending questions.

When to update:

- When a module boundary changes.
- When the stack changes.
- When PDF, preview, storage, or export architecture changes.
- When an MVP non-goal becomes part of scope.
- When a major risk is resolved or newly discovered.

### docs/product-requirements.md

Objective:

Capture what the product must do, what it should not do yet, and what success means for the MVP.

Audience:

- The maintainer as product owner.
- Future contributors.
- AI coding agents planning implementation work.

Suggested index:

- Problem statement.
- Target user.
- User goals.
- MVP scope.
- Non-goals.
- Core workflows.
- Functional requirements.
- Non-functional requirements.
- Acceptance criteria.
- Open product questions.

When to update:

- When a user workflow changes.
- When requirements are added, removed, or clarified.
- Before implementation work starts on a large feature.
- After a decision changes MVP scope.

### docs/security.md

Objective:

Document how Resume Studio protects private resume data and avoids accidental leakage in a public repository.

Audience:

- The maintainer.
- Future contributors.
- AI coding agents touching storage, export, Electron IPC, or filesystem code.

Suggested index:

- Security goals.
- Threat model.
- Data classification.
- Private data storage strategy.
- Public repository safety rules.
- Electron security boundaries.
- Filesystem access rules.
- Link and PDF safety.
- Dependency and build considerations.
- Future encryption notes.

When to update:

- When storage behavior changes.
- When private data paths change.
- When Electron IPC APIs change.
- When export behavior changes.
- When encryption or sync is added.
- When a leakage risk is discovered.

### docs/data-model.md

Objective:

Define the source resume schema, validation rules, and how Portuguese and English resume files relate to each other.

Audience:

- The maintainer.
- Future contributors.
- AI coding agents implementing schemas, forms, validation, import, export, or templates.

Suggested index:

- Design goals.
- File layout.
- Resume schema overview.
- Profile model.
- Contact link model.
- Experience model.
- Education model.
- Projects model.
- Skills model.
- Thesis or research model.
- PT/EN consistency rules.
- Validation errors versus warnings.
- Migration notes.

When to update:

- When schema fields are added, removed, or renamed.
- When validation rules change.
- When the visual editor supports a new section.
- When site export requires a new source field.
- When PDF template requirements affect data shape.

### docs/agents.md

Objective:

Give AI coding agents project-specific instructions so future changes preserve architecture, privacy, and documentation conventions.

Audience:

- AI coding agents.
- The maintainer reviewing agent work.

Suggested index:

- Project summary.
- Hard rules.
- Privacy rules.
- Documentation rules.
- Testing expectations.
- Architecture boundaries.
- Files agents may edit freely.
- Files requiring extra care.
- Definition of done.

When to update:

- When the project gains new conventions.
- When repeated agent mistakes appear.
- When architecture boundaries change.
- When tests or validation workflows change.
- When security requirements become stricter.

### docs/site-export.md

Objective:

Document how Resume Studio turns resume source files into complete Next.js translation JSON files.

Audience:

- The maintainer.
- Future contributors.
- AI coding agents implementing or modifying export behavior.

Suggested index:

- Export goal.
- Input files.
- Output files.
- Site base file strategy.
- Paths updated by exporter.
- Paths preserved by exporter.
- Mapping table.
- Encoding checks.
- Validation rules.
- Manual copy workflow.
- Future automatic deploy notes.

When to update:

- When the Next.js translation schema changes.
- When the exporter updates new paths.
- When output filenames change.
- When copy/deploy workflow changes.
- When encoding or validation rules change.

### docs/release-flow.md

Objective:

Describe the difference between saving drafts, exporting current files, and publishing historical versions.

Audience:

- The maintainer.
- Future contributors.
- AI coding agents implementing storage or release behavior.

Suggested index:

- Release concepts.
- Draft save flow.
- Current export flow.
- Publish version flow.
- Published snapshot layout.
- Manifest format.
- Restore behavior.
- Manual site update workflow.
- Future automation notes.

When to update:

- When output paths change.
- When publish behavior changes.
- When history metadata changes.
- When restore behavior is added or changed.
- When deploy automation is added.

### docs/decisions/ADR-0001-stack.md

Objective:

Record the stack decision: Electron, React, MUI, TypeScript, Zod, JSON, and Chromium-based PDF generation.

Audience:

- The maintainer.
- Future contributors.
- AI coding agents questioning the stack choice.

Suggested index:

- Status.
- Context.
- Decision.
- Options considered.
- Decision drivers.
- Consequences.
- Follow-up decisions.

When to update:

- When the stack changes.
- When a major dependency is replaced.
- When a decision is superseded by a new ADR.
- When important consequences become clear during implementation.

## Maintenance Rules

- Prefer short, specific documents over one large catch-all file.
- Keep implementation details in code and contracts in docs.
- Update docs in the same change that alters architecture, data shape, export behavior, or security boundaries.
- Use examples with fake data only.
- Avoid real names, emails, phone numbers, links, or resume content unless they are intentionally public examples.
- Keep docs useful for both humans and AI agents.

