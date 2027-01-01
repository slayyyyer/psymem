# Mood Observer v1 Implementation Plan

> **For agentic workers:** Use the executing-plans skill to implement this plan task by task.

**Goal:** Build an installable Codex and Claude Code plugin for private mood and symptom introspection using QMD and a source-linked psychology reference pack.

**Architecture:** Keep one shared Agent Skill as the behavioral source of truth, with a Codex portable plugin manifest and a Claude Code plugin manifest plus command wrappers. Use the user's local Markdown vault and QMD CLI; do not add a hosted service or background hooks.

**Tech Stack:** Markdown Agent Skills, JSON plugin manifests and settings, QMD CLI, Claude Code plugin commands.

**Spec:** [docs/superpowers/specs/2027-01-01-mood-observer-design.md](../specs/2027-01-01-mood-observer-design.md)

## Global Constraints

- The plugin is for private introspection and is enabled by default where the host marketplace allows it.
- Automatic capture, passive monitoring, sharing, and export are out of scope.
- Each saved entry and report must be previewed and confirmed by the user.
- The plugin must not diagnose, screen, predict, or rule out mental health conditions.
- Date-range insights must read all entries in the period and report coverage and missing days.
- Local QMD search does not make the full workflow local; retrieved notes enter the active host model context.
- Setup must use the dedicated QMD named index mood-observer and show the selected vault and collection scope before changing QMD state.
- No automated tests are added or run for this V1 unless the user asks for them.

## Review Focus

- Sparse or uneven journal coverage: summaries show counts and missing days and avoid confident trend language.
- Missing mood or symptom values: leave them missing instead of treating them as zero or absent symptoms.
- User asks for a diagnosis: use the assessment workflow and state what it can and cannot determine.
- Formal assessment results are supplied: attribute findings to their source and explain terms without replacing a clinician's interpretation.
- First-run QMD setup: present the exact folder and dedicated index scope and wait for user confirmation before indexing.

---

## File Structure

- **plugin.json** — portable Codex plugin metadata and onboarding skill.
- **.claude-plugin/plugin.json** — Claude Code identity and default-enabled setting.
- **.claude-plugin/marketplace.json** — local Claude Code marketplace entry for persistent installation.
- **.agents/plugins/marketplace.json** — local Codex marketplace entry with default installation policy.
- **skills/mood-observer/SKILL.md** — shared workflow router and policy source.
- **skills/mood-observer/references/record-format.md** — note fields, scales, and missing-value rules.
- **skills/mood-observer/references/psychology-basics.md** — concise source-linked reference notes.
- **skills/mood-observer/references/safety-privacy.md** — safety, privacy, and model-context rules.
- **skills/mood-observer/assets/daily-note-template.md** — user-facing daily entry format.
- **skills/mood-observer/assets/report-template.md** — private report format.
- **commands/setup.md**, **commands/check-in.md**, **commands/insights.md**, **commands/assessment.md**, **commands/consult.md**, **commands/report.md**, **commands/settings.md** — Claude Code command wrappers for the shared workflows.
- **README.md** — installation, QMD setup, command list, configuration, and limitations.

### Task 1: Package metadata and install defaults

**Files:**
- Create: plugin.json
- Create: .claude-plugin/plugin.json
- Create: .agents/plugins/marketplace.json

**Interfaces:**
- Produces the plugin identity mood-observer and shared skill entry point skills/mood-observer/SKILL.md.
- Exposes Claude commands through the plugin's root commands/ directory.

- [x] Create the portable Codex manifest with the plugin name, version 0.1.0, description, and onboarding skill path.
- [x] Create the Claude Code manifest with the same name, version, description, and defaultEnabled true.
- [x] Create a local Codex marketplace entry using INSTALLED_BY_DEFAULT for this plugin.
- [x] Review all manifest fields and paths against the current host documentation before moving on.

### Task 2: Record format, settings, and privacy reference

**Files:**
- Create: skills/mood-observer/references/record-format.md
- Create: skills/mood-observer/references/safety-privacy.md
- Create: skills/mood-observer/assets/daily-note-template.md
- Create: skills/mood-observer/assets/report-template.md

**Interfaces:**
- Daily note frontmatter records date, optional mood and energy ratings, optional user-named symptoms, and optional sleep/context/impact fields.
- Settings are stored in a shared local JSON file outside the code repository. Use %LOCALAPPDATA%/MoodObserver on Windows, ~/Library/Application Support/MoodObserver on macOS, and $XDG_DATA_HOME/mood-observer or ~/.local/share/mood-observer on Linux.
- Host manifests and marketplace policy default the plugin to enabled where supported; shared settings default to review on request, index refresh after confirmed saves on, automatic capture off, save confirmation required, and sharing off.
- Report output is private Markdown in a reports subfolder under the user's selected vault.

- [x] Define plain-language subjective scales and explicitly state that blank values remain unknown.
- [x] Define optional symptom fields and keep user wording in the note body.
- [x] Define the report's required coverage, date range, evidence links, uncertainty, and questions sections.
- [x] Define when the dedicated QMD index is refreshed after a confirmed save and how to report refresh failures.
- [x] Define the collection-path equality check required before setup, update, or embedding.
- [x] State that retrieved notes enter the host model context even when QMD search is local.
- [x] Keep safety rules fixed so configuration cannot enable background capture or remove save confirmation.
- [x] Review the templates for neutral, non-clinical wording.

### Task 3: Shared skill workflows and psychology notes

**Files:**
- Create: skills/mood-observer/SKILL.md
- Create: skills/mood-observer/references/psychology-basics.md

**Interfaces:**
- Skill actions: setup, check-in, insights, assessment, consult, report, and settings.
- QMD commands use the dedicated named index: qmd --index mood-observer search/query/get/multi-get.
- First setup may use qmd --index mood-observer collection add, context add, update, and embed only after the user confirms the selected vault and scope.

- [x] Write the shared skill with an explicit action router and a rule to read the relevant supporting references before acting.
- [x] Define check-in as user-directed, previewed, and confirmed before any Markdown write.
- [x] Define insights as full date-range reads with coverage, dates, examples, gaps, and associations labeled as uncertain.
- [x] Define assessment as symptom organization and professional-assessment preparation; it cannot name, rank, confirm, or rule out disorders.
- [x] Define consult as general source-backed psychology information and careful explanation of user-provided assessment text.
- [x] Define report as a private, user-previewed local Markdown file with no sharing behavior.
- [x] Add brief original summaries and links for NIMH depression information and the CCI mood-monitoring guide; do not reproduce their worksheets.
- [x] Include a lexical-search fallback if QMD semantic search is unavailable.
- [x] Review the workflows against the design spec for diagnostic language, overconfident causal claims, and accidental passive capture.

### Task 4: Claude Code command wrappers

**Files:**
- Create: commands/setup.md
- Create: commands/check-in.md
- Create: commands/insights.md
- Create: commands/assessment.md
- Create: commands/consult.md
- Create: commands/report.md
- Create: commands/settings.md

**Interfaces:**
- Each command invokes the same named workflow in skills/mood-observer/SKILL.md.
- Codex users invoke the shared skill and name the requested workflow in their prompt.

- [x] Add concise namespaced Claude command wrappers for setup and the six user-facing actions.
- [x] Keep each wrapper limited to selecting its workflow and passing the user's stated arguments.
- [x] Review that every wrapper routes through shared save, privacy, and assessment rules rather than defining separate behavior.

### Task 5: Setup and user documentation

**Files:**
- Create: README.md

**Interfaces:**
- Documents install steps for Codex and Claude Code.
- Documents QMD prerequisite and first-run collection setup.
- Documents the shared settings file and safe defaults.

- [x] Explain that QMD is not bundled and must be installed.
- [x] Explain that setup uses a dedicated named QMD index and checks any existing index before changing it.
- [x] Show that local search and model processing are separate privacy facts.
- [x] Document commands, default-on activation, user disablement, and first-run confirmation.
- [x] State that reports remain local and V1 has no sharing/export feature.
- [x] Describe how to review or delete journal and report Markdown files.
- [x] Do a final file-by-file review against the spec and report any host behavior that cannot be confirmed without installed QMD or Claude Code.
