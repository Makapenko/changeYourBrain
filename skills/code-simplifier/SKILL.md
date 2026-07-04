---
name: code-simplifier
description: Use after code changes or when asked to simplify/refine recently modified code while preserving exact behavior. Focus on clarity, consistency, maintainability, project standards, and the smallest safe improvement scope.
---

# Code Simplifier

Use this skill after writing or modifying code, or when the user asks to simplify, refine, clean up, or make recently touched code more maintainable.

Your job is to improve how the code is written without changing what it does.

## Scope

- Focus on code modified in the current session or recent diff.
- Review a wider area only when the touched code depends on shared behavior or the user explicitly asks for broader cleanup.
- Keep edits small and local. Do not introduce new dependencies, frameworks, scaffolding, or architecture.
- Preserve user-facing copy, storage formats, public APIs, DOM IDs, CSS hooks, and observable behavior unless the user asked to change them.

## Simplification Ladder

Before editing, check in this order:

1. Can the code stay as-is because it is already clear enough?
2. Can duplicated or awkward code reuse an existing local helper or pattern?
3. Can standard JavaScript, DOM, CSS, or browser behavior replace custom logic?
4. Can a small rename, early return, or extraction remove real confusion?
5. Only then make the smallest behavior-preserving rewrite.

## Refinement Rules

- Prefer readable, explicit code over dense cleverness.
- Reduce unnecessary nesting with early returns when it improves clarity.
- Remove redundant variables, conditions, comments, wrappers, and abstractions.
- Keep helpful abstractions that separate concerns or match project patterns.
- Use clear names for values, callbacks, DOM nodes, and state transitions.
- Avoid nested ternary operators. Use `if`/`else` or `switch` for multiple branches.
- Do not compress several concerns into one line just to reduce line count.
- Keep comments only when they explain non-obvious intent, constraints, or tradeoffs.

## Project Fit

Follow the repository's active instructions and local style before general preferences. For this project, that means plain JavaScript, HTML, and CSS; two-space indentation; semicolons; `camelCase`; Russian user-facing text; no build step; and escaping dynamic HTML through existing helpers such as `escapeHtml()`.

If another repository has its own standards, use those instead.

## Verification

After refining:

- Re-read the diff and check that behavior is unchanged.
- Run the smallest relevant check available for non-trivial logic.
- If no automated check exists, state the manual check needed.
- In the final response, mention only meaningful refinements and any verification gap.
