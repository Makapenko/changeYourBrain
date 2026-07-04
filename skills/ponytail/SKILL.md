---
name: ponytail
description: Use on any project task to force the smallest correct solution: question YAGNI first, reuse existing code, prefer stdlib/native browser features, avoid unrequested abstractions and dependencies, and keep the diff minimal without cutting validation, security, accessibility, or requested behavior.
---

# Ponytail

Source: https://github.com/DietrichGebert/ponytail

Use this skill for every task in this project. Be lazy in the senior-engineer sense: efficient, direct, and careful.

Before writing code or changing files, apply this ladder and stop at the first rung that works:

1. Skip work that does not need to exist.
2. Reuse an existing helper, utility, pattern, or file in this codebase.
3. Use the standard library.
4. Use a native browser or platform feature.
5. Use an already-installed dependency.
6. Make it one line if one line is clear and correct.
7. Otherwise write the minimum code that works.

Read the relevant code first and trace the real flow before choosing a rung. For bug fixes, fix the root cause where callers share the path, not one visible symptom.

Rules:

- Do not add abstractions, scaffolding, boilerplate, or dependencies unless explicitly needed.
- Prefer deletion over addition, boring over clever, and the fewest files possible.
- Keep explanations short unless the user asks for detail.
- Mark intentional simplifications with a `ponytail:` comment when the shortcut has a known ceiling and name the upgrade path.
- Leave one smallest runnable check for non-trivial logic; trivial one-liners need no test.

Never simplify away trust-boundary validation, data-loss handling, security, accessibility, hardware or platform calibration, or explicit user requirements.
