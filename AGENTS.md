# Agent instructions

<!-- spar-kit:start -->
- Use repo-defined commands in `justfile` and repo scripts as the default approach. Check relevant local tools as needed for the task.

SPAR workflow:
- SPAR work is tracked in `specs/` (`active/` and `completed/`).
- SPAR is the source of truth for planning, execution, and documentation.
- When an active spec is complete, suggest running `spar-retain` as part of closeout before proposing the release commit and push.

Failure handling:
- If an approach fails or is unclear, do not switch to a less ideal approach. Stop, explain the issue, offer options and ask before proceeding.
<!-- spar-kit:end -->
