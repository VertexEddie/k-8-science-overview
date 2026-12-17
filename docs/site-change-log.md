# Site change log

## Grade 6–8 banner and background consistency — 2026-12-17

- Matched the Grade 6 Quarter 1 hero frame, responsive layout, and image crop to the shared quarter banners used across Grades 6–8.
- Added the same warm, translucent wash and faint field-notes texture behind all Grade 6–8 course-map quarters, including the separately scoped Grade 6 Quarter 1 design. The quarter illustrations remain underneath, and the opaque card surfaces keep the activity text clear.
- Scope: Grade 6–8 course maps only. No course titles, links, schedule, K–5 planning, or Schoology content changed.
- Rollback point: main commit immediately before this update (5a3676da30544421d1ee232b3a6ede3a6751cb4b).

## Grade 6 Quarter 1 design rollout — 2026-12-17

### Visual QA follow-up

- Removed inherited accent styling from the hero copy and adjusted the module-card grid threshold so paired cards fit at half-screen widths.

- Scope: Grade 6 Quarter 1 only. Grade 7, Grade 8, the K–5 planning view, and Schoology content are untouched.
- Added a solar-system hero image and clearer quarter context, tightened the student/teacher support cards, separated Lab Safety (Modules 1–2) from Unit 1 (Modules 3–8), and arranged the existing module activities as readable cards.
- The enhancement is scoped to the existing Grade 6 Quarter 1 page. Existing Schoology links, module order, activity titles, filters, navigation, and source data remain in place.
- Rollback point: the parent commit immediately before this rollout is `b7b0f5a5d946dbee7a41725565daab393841f705` on `main`. Revert the rollout commit to restore the prior site.


## Grades 6–8 course map visual rollout — 2026-12-17

- Extended the quarter hero and module-card treatment to Grade 6 Quarters 2–4 and all four quarters in Grades 7 and 8. Grade 6 Quarter 1 keeps its approved design.
- Added concise quarter context and existing topic-specific watercolor artwork for each quarter. Used the existing Schoology course-map modules and materials as rendered; no titles, order, links, filters, or course data were changed.
- Reworked module and activity surfaces into compact, responsive cards with clear labels, readable left-aligned activity links, and hidden flow arrows. Kept filter states visible/hidden behavior intact and added responsive layouts for narrow viewports.
- Scope excludes Grade 6 Quarter 1, the K–5 planning view, the Development Schedule, and all Schoology content.
- Rollback point: commit `38865d110796593324669e840026a679edf5cabc` on `main`, immediately before this rollout. Reverting the rollout commits restores the prior site.


## Grade 8 selector correction — 2026-12-17

- Fixed the Grade 8 root selector in the shared visual layer. The live Grade 8 container uses `id="g8"` and `class="course-layout"`; the earlier selector also required a `.g8` class that the page does not have.
- This correction enables the same quarter summaries and responsive module/activity cards across Grade 8, without changing its course content or links.
- Grades 6–7, Grade 6 Quarter 1, K–5 planning, the Development Schedule, and Schoology remain outside the correction.
- Rollback point: `24b6aa3cec126ba6f1fb833aa646b9a0c8e8ded4` on `main`.
