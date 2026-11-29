# Implementation Plan - spar-init-tool-recommendations

## Summary

Completed the tool-recommendation workflow across skills, agent instructions, shared payload, package checks, tests, and documentation. Built and verified the npm artifact.

## Approach

The implementation added relevant tool assessment and offers to Section 2, aligned the install and documentation contracts, and validated both source behavior and the built package. Final agent guidance uses live tool assessment and repo-defined commands.

Downstream impact map:

| Area | Files and delivered outcome |
| --- | --- |
| Agent instructions | `AGENTS.md`, `install-root/AGENTS.md`, `install-root/CLAUDE.md`: direct agents to repo-defined commands and relevant tools. Preserve the user's workflow edits. |
| Initialization | `install-root/skills/spar-init/SKILL.md`: align setup steps and description with version verification, tool assessment, guidance review, and closeout. Retire the dedicated local-directory gitignore check. |
| Shared install payload | `install-root/targets/default.json` and `install-root/.spar-kit/.local/tools.yaml`: retire the inventory asset and its install entry. Shared assets remain the version marker and spec scaffold. |
| Package validation | `lib/pack-prep.mjs`: align required payload paths with the shared install manifest. `package.json` already packages `install-root`, `lib`, and `bin`; confirm its file selection through the built tarball. |
| Install/upgrade tests | `test/install-validation.test.mjs`: cover current clean layouts, managed guidance, legacy-local-file preservation, version updates, idempotence, and target combinations. Align the existing AGENTS.md assertion with the current instruction contract. |
| Packaging tests | `test/pack-prep.test.mjs`: verify the revised payload succeeds through preparation and required current assets remain validated. |
| Onboarding and value claims | `README.md`, `docs/index.html`: describe tool assessment and recommendations in onboarding, setup steps, and the feature list/cards. |
| Current project contracts | `technicalBrief.md`, `ROADMAP.md`, `BETA1-RELEASE-CHECKLIST.md`: align payload examples, tooling guidance, and release checks. Mark changed checklist items for fresh verification. |
| Overlapping active specs | `specs/active/extended-agent-support/extended-agent-support-spec.md` and `specs/active/github-pages-landing/github-pages-landing_spec.md`: reconcile current payload and landing-page feature descriptions, linking this change where useful. |

## Execution Constraints

- Apply skill edits to the packaged source and refresh installed copies through the installer when needed.
- Preserve custom files, custom instruction content, and the user's existing workflow edits.
- Keep wording concise and focused on desired behavior.
- Keep generic installer-policy support stable while updating asset configuration.
- Use temporary directories for package output, extraction, and installation fixtures; verify resolved paths before recursive cleanup.
- Use the existing `just pack-prep` release gate and `npm pack` build flow. Review any derived version or template changes produced by preparation.
- Follow repository failure handling when validation identifies a blocker.

## Tasks

- [x] 1. Add relevant tool recommendations to Section 2, including the agreed treatment of `rg`, `jq`, and `just`, actionable offers, authorization, and post-action checks.
- [x] 2. Align the skill description, overview, closeout, stop conditions, and completion criteria with tool assessment and recommendations.
- [x] 3. Apply the user's wording refinement to the skill, spec, and plan; review the result for direct, concise instructions.
- [x] 4. Audit downstream consumers and expand the spec and plan to cover installation, packaging, tests, guidance, documentation, and artifact validation.
- [x] 5. Update repository and packaged agent instructions, preserving existing workflow edits. Complete the initialization sequence by retiring the obsolete local-directory check and renumbering the remaining steps.
- [x] 6. Retire the authored inventory file and its shared install entry. Update `REQUIRED_INSTALL_PAYLOAD` in `lib/pack-prep.mjs` to match the revised payload.
- [x] 7. Update install and packaging tests. Cover every named target plus general and Claude/Cursor multi-target layouts, current instruction content, clean shared assets, and upgrades that refresh guidance/skills while preserving custom content and legacy local files. Resolve the existing instruction-assertion mismatch as part of these contract tests.
- [x] 8. Update README and landing-page onboarding/feature copy, technical brief, roadmap, release checklist, and the two overlapping active specs. Review remaining references for current guidance versus retained history and upgrade fixtures.
- [x] 9. Review the written tool scenarios and run `git diff --check` and `npm test`. Resolve failures within the agreed scope and record results.
- [x] 10. Run `just pack-prep` and review its output and derived-file diff. Build an actual tarball with `npm pack --json --pack-destination <temporary-package-dir>`. Record the path and inspect its file manifest and extracted tree against the revised payload and package entrypoint.
- [x] 11. Run the extracted tarball's CLI with Node against temporary repositories: general; each of `--codex`, `--claude`, `--cursor`, `--copilot`, `--windsurf`, `--gemini`, `--opencode`; and `--claude --cursor`. Exercise upgrades and repeat installs with legacy local files and custom instruction/skill content. Verify file placement, refreshed managed content, preservation, version, and install-report output.
- [x] 12. Review the final diff, reference audit, build output, package smoke results, and checklist status. Record validation evidence and ask before `spar-retain`.

## Validation Strategy

- Review Windows/GitHub, macOS/GitLab/Python with a justfile, and Bitbucket/JSON-heavy scenarios, plus missing tools and compatibility needs.
- Search current source, guidance, tests, and docs for `tools.yaml`, tool-index claims, and `.spar-kit/.local` dependencies. Classify surviving references as upgrade fixtures, engineering history, or actionable guidance.
- Verify clean installations contain the current shared assets, target-native instructions, and skills. Compare installed instructions with the current payload and check managed-block behavior.
- Verify upgrade fixtures retain legacy local-file bytes and custom instruction/skill content while managed guidance and skills refresh correctly; repeat the install to confirm idempotence.
- Run the full source suite through `npm test`, followed by the required `just pack-prep` release gate. The latter also validates version/template synchronization and required payload paths.
- Inspect the actual npm tarball file list and extracted package tree, including current assets, target manifests, instructions, skills, CLI/runtime files, version agreement, and the retired asset's removal.
- Smoke-test the extracted artifact through `node <extracted-package>/bin/spar-kit.mjs <fixture-directory> [target-flags]`. Keep the package path independent of the workspace to verify packaged behavior.
- Review README/landing-page parity and current technical/planning references. Preserve the existing page structure and review changed copy in its surrounding markup.
- Record exact commands, exit results, test counts, tarball path, smoke-test matrix, and any limitations in this plan before closeout.

## Risks / Follow-ups

- Legacy installations may contain user-customized local files; preserving them while refreshing managed guidance is the migration policy.
- Existing installed skills pick up the revised workflow when refreshed through the supported installer.
- The reusable `seed_if_missing` policy remains available independently of the current asset configuration.
- The artifact and extraction paths below are temporary build outputs. The validation summary remains part of this retained record.
- Future source-suite runs may require elevated execution because the sandbox denied Node child processes in this environment.

## Final Validation Results

Implementation and validation are complete. Retention reconciled this spec and plan on 2026-11-29. All tasks passed; the completed change folder is the durable source of truth.

| Check | Command or method | Result |
| --- | --- | --- |
| Source regression suite | `npm test` | 32 passed, 0 failed. |
| Release gate | `just pack-prep` | Passed; 32 tests passed again. Root, payload, and package version agree at 0.2.0. |
| Package build | `npm pack --json --pack-destination <build-directory>` | Built 32-file tarball, 20,977 bytes. |
| Artifact inspection | Manifest and extracted-tree assertions | Required assets, target configs, CLI/runtime files, instructions, skills, and version verified. |
| Packaged CLI matrix | `node <extracted-package>/bin/spar-kit.mjs <fixture> [flags]` | 27 successful CLI runs: fresh, upgrade, and repeat install for general, seven named targets, and Claude + Cursor. |
| Migration | Byte/content assertions in source tests and artifact smoke checks | Managed instructions and skills refreshed; custom instruction content, custom skills, justfile, spec work, and legacy local bytes preserved. |
| Reference audit | Current source, docs, guidance, and active specs | Remaining inventory references are upgrade fixtures and this change's engineering record. |
| Documentation review | README/landing-page parity and surrounding markup/CSS review | Setup steps and tool-recommendation copy agree; the existing list styling accommodates three setup steps. |
| Final diff | `git diff --check` and scoped review | Passed; existing workflow edits preserved. |

Build directory: `C:/Users/jedde/AppData/Local/Temp/spar-kit-tool-recommendations-a13175be5db241268d05ad1f44b375a9`

Tarball: `C:/Users/jedde/AppData/Local/Temp/spar-kit-tool-recommendations-a13175be5db241268d05ad1f44b375a9/spar-kit-install-0.2.0.tgz`

Supporting evidence in the build directory:

- `pack-manifest.json`: npm's package manifest.
- `artifact-smoke.mjs`: executable smoke-check script.
- `artifact-smoke-results.json`: results for the nine target configurations.
- `extracted/package/`: the inspected package used for every artifact smoke check.

Validation ran on Windows. The installer/layout matrix covers all targets; agent-native interactive behavior and execution on macOS/Linux remain separate release checks. The release gate emitted an existing Node DEP0190 notice from its shell-based test launcher and completed successfully.

Release preparation produced no derived version or template changes. Package filtering already selected the intended assets, so package.json required no change. The prior AGENTS.md assertion mismatch is resolved by validating the installed instruction contract against the current payload.

Broader documentation was updated during the approved implementation: README, landing page, technical brief, roadmap, release checklist, and overlapping active specs. Retention review found those updates complete.
