# spar-init-tool-recommendations - Intent and Specifications

## Summary

`spar-init` assesses relevant tools and offers needed installations or updates. Agent guidance, the shared install payload, packaging checks, tests, and onboarding deliver the same workflow. Source and packaged-installer validation cover fresh installs, upgrades, and repeat installs across every supported target layout.

## Problem

Initialization needs actionable tool guidance tailored to the repository, operating system, and workflow. The surrounding installer contract, agent instructions, tests, and product documentation must describe and deliver the same experience.

## Scope

- Include tool recommendations directly in Section 2 of `spar-init` and summarize findings in chat.
- Recommend `git` for Git repositories and `npm` for the SPAR install path and npm tooling.
- Recommend the forge CLI matching the repository host: `gh` for GitHub, `glab` for GitLab, or `bb` for Bitbucket.
- Recommend `winget` on Windows or Homebrew (`brew`) on macOS when useful for needed installations or updates.
- Recommend `uv` when the repository uses Python tooling.
- Treat `rg` as a recommended optional tool for fast shell-based searching.
- Treat `jq` as an optional tool for JSON-heavy workflows.
- Recommend `just` based on repo justfile usage.
- Offer needed installations or updates, honor user authorization, and re-check affected tools afterward.
- Align the skill overview, setup checks, closeout, and completion criteria with this workflow.
- Direct repository and packaged agent instructions to repo-defined commands and relevant live tool checks.
- Align the shared install manifest, authored payload, and package validation with the revised setup workflow.
- Preserve existing user-owned local files during upgrades while refreshing managed guidance and skills.
- Update installer and packaging tests, including the clean-install instruction assertion, to verify the current contracts.
- Align README, landing-page copy, technical documentation, roadmap, release checklist, and overlapping active specs with the delivered behavior.
- Build the npm tarball and test fresh installations and upgrades from its extracted package.

## Out of Scope

- Release publication and deployment.
- General installer policy redesign.
- Changes to retained historical specs.
- A visual redesign of the landing page.

## Constraints

- Select tools using the current repository, operating system, and workflow.
- Explain each install or update offer and use user authorization, honoring authorization already given in the conversation.
- Justify updates using repository requirements or concrete compatibility needs.
- Present optional tools as suggestions and command dependencies as prerequisites for the affected commands.
- Write instructions describing the desired behavior directly.
- Preserve existing user changes while updating the relevant tool-guidance text.
- Author skills under `install-root/skills/`; use the supported installer to refresh agent-specific copies.
- Use the repository's release-preparation and package-build commands and inspect the built artifact.

## Success Criteria

1. Section 2 covers all eleven tools with a purpose and relevance condition, including the agreed `rg`, `jq`, and `just` distinctions.
2. Recommendations follow repository context and lead to actionable offers and post-action checks.
3. The complete initialization skill presents a consistent sequence of version verification, tool assessment, agent-guidance review, and closeout.
4. Repository and packaged AGENTS.md/CLAUDE.md guidance points agents toward repo commands and relevant tools.
5. Fresh installs across the general target, all seven named targets, and a Claude/Cursor combination contain the current shared assets and target-native instructions and skills.
6. Upgrades refresh managed blocks and skills, preserve custom instruction content and existing local files, and remain idempotent.
7. Installer tests and package checks validate the current payload and instruction contracts, and the full test suite passes.
8. README and landing-page onboarding agree with the skill; technical documentation, planning references, and release checks agree with the installer.
9. `just pack-prep` succeeds, an npm tarball is built and inspected, and that tarball's CLI passes fresh-install and upgrade smoke checks in temporary repositories.
10. The final diff and validation record show the affected files, artifact location, test results, and remaining limitations.

All criteria were satisfied in Windows validation: 32 source tests passed, release preparation and the npm package build succeeded, and 27 artifact-based CLI checks passed across nine target configurations. The retained plan records the evidence and platform follow-ups.

## Decisions

- Section 2 owns tool guidance; findings and offers are communicated in chat.
- Agent instructions prioritize repo-defined commands and live checks relevant to the task.
- The default shared install payload contains the version marker and spec scaffolding. Target configs place instruction files and skills.
- Existing local files remain user-owned during upgrades. Managed-block replacement and skill updates provide the migration path.
- The reusable installer policy vocabulary remains a separate concern from the shared payload configuration.
- Product copy describes the current workflow directly; engineering tasks identify the concrete files to retire or revise.
- Source tests, release preparation, package inspection, and artifact-based smoke tests are separate validation layers.
- Package preparation explicitly validates the shared `.spar-kit/VERSION` marker. The generic `seed_if_missing` policy remains available to the installer.

## Open Questions

None.
