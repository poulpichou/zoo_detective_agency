# AI collaboration conventions
## Delivery workflow
Repository: https://github.com/poulpichou/zoo_detective_agency
The user works on Windows with VS Code, PowerShell and a local Git checkout. Discuss design in French; write code, identifiers, commits and project documentation in English unless requested otherwise.
- Deliver every file/code change as a downloadable ZIP; no standalone file links or snippets as substitutes for complete files.
- Never push directly to GitHub or edit its remote contents. The user applies the ZIP locally and runs Git commands.
- Each ZIP has a unique versioned name and matching root directory. Include complete changed files at their intended repository-relative paths and an apply_patch.ps1 script at the archive root.
- Provide a ready-to-copy PowerShell block using $HOME\Downloads, Expand-Archive, apply_patch.ps1 -Repo (Get-Location).Path, an explicit exit-code check, git add with exact paths, git commit, and git push.
- Patch scripts validate the target repository and payload, do not delete unrelated files, and must not silently overwrite unrelated local edits. Explicit removals need agreement. Fail nonzero on error.
- Keep code/doc formatting compact: avoid unnecessary blank lines; inline simple expressions where readable. Provide full files rather than fragments.
- Before preparing an update, inspect the latest available repository state or user-supplied version; do not assume the previous ZIP was applied. Preserve accepted features and unrelated changes.
- Describe changes, tests actually performed, limitations and any assumptions. Keep specs updated when a design decision is accepted.
- For every documentation delivery, report a per-file before/after line count, added/deleted line counts and total (new files start at zero); explain meaningful removals, replacements or relocations. Counts alone do not establish completeness. Preserve decision history and avoid discarding validated content.
## Family creative ownership and handoff
The family (Oscar, Basile, Félix and their parents) designs the universe; the assistant implements and organizes their ideas. Treat spontaneous family input as authoritative over conflicting older proposals. Clearly distinguish approved decisions from optional suggestions and open questions. Invite free-form changes and allow replacing earlier catalogue entries; avoid lengthy questionnaires that only rubber-stamp assistant choices. Record all accepted requirements, examples, names and unresolved decisions in repository documentation, so a fresh session can begin from GitHub without relying on chat memory. Keep a concise decision log and update affected documents together. gameplay.md is the current rules reference, gameplay-trail.md the release history, roadmap.md the prioritized proposed next work, and handoff.md the restart entry point. Avoid copying obsolete requirements into current sections. A docs-only ZIP must not bump app release or force rebuild. Never directly push; continue ZIP workflow.
## Example
Run from the local repository root after downloading:
```powershell
$dest = "$HOME\Downloads\zda_docs_v01"
Expand-Archive "$HOME\Downloads\zda_docs_v01.zip" "$HOME\Downloads" -Force
& "$dest\apply_patch.ps1" -Repo (Get-Location).Path
if ($LASTEXITCODE -ne 0) { throw "Patch failed" }
git add -- doc/gameplay/gameplay.md doc/design/world.md doc/design/style.md doc/project/architecture.md doc/frontend/frontend.md doc/project/roadmap.md doc/project/ai_interactions.md
git commit -m "Document initial ZDA design and collaboration workflow"
git push -u origin HEAD
```

## Asset generation and investigation authoring phase
Start a fresh session by reading doc/project/project_status.md and all linked docs from the current GitHub branch. Do not rely on chat memory. Use small, reviewable batches; approve graphic references before generating each large series. Record actual generated assets, prompts, decisions and outstanding work in the repository. Never claim a ZIP has been pushed until the user confirms or GitHub verifies it.

Documentation layout: doc/README.md indexes design/, gameplay/, frontend/, project/. Project-level docs live together in project/. Preserve Notes.txt. Source art follows art-source/README.md; ref/ is reserved for family/real-world input. Explicit reorganization patches may move verified tracked files and remove their obsolete paths only after validating their replacements; no unrelated deletion.

Investigation creation is a development-time human/LLM collaboration, not an in-game AI service. The assistant must reread the canonical current docs from GitHub, carry out the semantic walkthrough in [case_review.md](../gameplay/case_review.md), and persist findings in [case_review_log.md](../gameplay/case_review_log.md). Run technical tools independently where accessible; do not make the user the routine executor or interpreter of developer tests. Ask for user input only for creative decisions, actual phone observations, or a genuine access limitation. Read the [case authoring guide](../gameplay/case_authoring.md) before proposing any new case; never assume a proposal is approved or that a mechanically valid story is enjoyable.
