# DeloitteLand release naming

Original suite: V0.0.0 (V0). Integrated A1: V1.0.0 (V1). This coordinated iteration: V1.1.0.

Use VMAJOR.MINOR.PATCH consistently in all four integrated views, release notes and PR titles. Machine metadata and cache identifiers use vMAJOR.MINOR.PATCH. A release version does not establish deployment or database readiness.

| Upgrade | Increment | Example | Meaning |
| --- | --- | --- | --- |
| Big | Major; reset minor/patch | V1.1.2 → V2.0.0 | Fundamental experience, architecture or compatibility change |
| Middle | Minor; reset patch | V1.1.2 → V1.2.0 | Meaningful new capability or coordinated redesign |
| Small | Patch | V1.1.0 → V1.1.1 | Fix, polish, small non-breaking refinement |

One version per reviewable iteration, not per file or request. Preserve historical migration identifiers and V0 hashed routes. Record DB migrations and deployment independently.
