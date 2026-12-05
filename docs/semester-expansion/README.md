# MGIT PYQ Hub | Semester expansion handoff for Antigravity

**Owner review brief · 5 December 2026 · Delivery target: a working local preview on a feature branch**

Build a semester entrance for MGIT PYQ Hub so a first-year student can find Programming for Problem Solving (PPS) as easily as a third-semester student finds Discrete Mathematics today. Keep Semester 3 as the working reference for the subject cards, study screens, navigation, branding, and footer. Deliver the implementation through local review. Amaan will decide when to merge it into `main`.

## Start here if this is your first session

1. **Read the student journey and catalog (§1–2).** A semester is the term a student is enrolled in. Mid-1, Mid-2 and Semester End are exam choices inside the existing Semester 3 experience. A PYQ is a previous-year question. The searchable website index and the original files on Drive are separate.
2. **Before touching application code, create the local feature branch in §6.** Use the current site as your visual and behavioral baseline. The [three curriculum screenshots and footer reference](research/RESEARCH.md) are saved alongside this brief.
3. **Use the URL table in §3.** It maps each button to a real destination. For a programmatic starting point, read [drive-map.json](research/drive-map.json). Its subject keys identify courses even when a Drive folder uses an abbreviation. Resource links are useful with zero indexed items.
4. **Implement Semester 1 → PPS first (§5).** Walk that path end to end, then reuse it for the other fourteen new subjects. Semester 3 keeps its existing exam selector and populated study tools.
5. **Finish with the checks in §7.** Give Amaan the local URL, branch name and review evidence. Wait for his later merge instruction.

**If you resume after a context reset:** read this file and the [research checkpoint](research/RESEARCH.md), inspect the current feature-branch diff, and resume at the first unfinished acceptance row. Record the last verified route, remaining failures and local start command at each handoff. The research folder is documentation; the app should not depend on fetching files from the excluded docs directory.

## 1. What a student should see

| Screen | Cards or actions, in display order | Result |
|---|---|---|
| Home | **Semester 1**, **Semester 3** | Both are primary choices. Opening the site at its root starts here, including on a returning visit. |
| Home, second group | Heading **Upcoming**; **Semester 2**, **Semester 4** | Both cards are clickable. “Upcoming” describes resource availability. Students can already explore their subjects and Drive folders. |
| Semester 1, 2, or 4 | The five subjects for that semester, in the order in §2 | Selecting a semester goes straight to its subjects. Selecting a subject opens its two resource cards. |
| New subject | **Notes & Resources** and **Previous Year Questions (PYQs)** | Show separate counts and let students open either card even at zero. Each resource screen offers its corresponding verified Drive destination. |
| Semester 3 | The existing Semester End, Mid-1, and Mid-2 choices | Preserve the existing exam → subject → resource flow, including the different unit scopes, existing counts, and study tools. |

Use the full word **Semester** on cards. “Semester 3” identifies the term; “Semester End” identifies an exam within that term. Give them distinct IDs and state fields. Example breadcrumbs: **Home › Semester 1 › PPS › PYQs** and **Home › Semester 3 › Mid-2 › DM › Notes**. “Change exam” returns to Semester 3’s exam picker; the home brand returns to the four semester cards. Browser Back, Forward, refresh, and the header arrows must agree about where the student is.

## 2. Course catalog and initial counters

The three curriculum screenshots determine spelling and order. The IDs below are suggested internal keys, not official course codes. Only PPS needs an abbreviation in the visible title. For other courses, display the full name and allow it to wrap naturally.

| Semester | Order | Suggested key | Visible course title | Indexed notes | Indexed PYQs |
|---|---:|---|---|---:|---:|
| 1 | 1 | s1-matrices | Matrices and Calculus | 0 | 0 |
| 1 | 2 | s1-chemistry | Engineering Chemistry | 0 | 0 |
| 1 | 3 | s1-electrical | Basic Electrical Engineering | 0 | 0 |
| 1 | 4 | s1-electronics | Electronic Devices and Circuits | 0 | 0 |
| 1 | 5 | s1-pps | Programming for Problem Solving (PPS) | 0 | 0 |
| 2 | 1 | s2-ode-vc | Ordinary Differential Equations and Vector Calculus | 0 | 0 |
| 2 | 2 | s2-physics | Advanced Engineering Physics | 0 | 0 |
| 2 | 3 | s2-graphics | Engineering Graphics and Computer Aided Drafting | 0 | 0 |
| 2 | 4 | s2-english | English for Skill Enhancement | 0 | 0 |
| 2 | 5 | s2-data-structures | Data Structures | 0 | 0 |
| 4 | 1 | s4-statistics | Computer oriented Statistical Methods | 0 | 0 |
| 4 | 2 | s4-os | Operating Systems | 0 | 0 |
| 4 | 3 | s4-algorithms | Algorithm Design and Analysis | 0 | 0 |
| 4 | 4 | s4-networks | Computer Networks | 0 | 0 |
| 4 | 5 | s4-ml | Machine Learning | 0 | 0 |

**PPS is link-only for this milestone.** Show **0 Notes** and **0 PYQs**. The Notes action opens [PPS Notes](https://drive.google.com/drive/folders/1gjWkFhu5p0Nfa1fc5UxTOKw9KoNAlcNx); the PYQs action opens [PPS papers](https://drive.google.com/drive/folders/1Qak8v8-wRgIcsRXglZyzS4fOl_QNLqVR). Treat both in-site lists as empty. Leave OCR, transcription, question extraction and indexing for a later request. Do not preview or count Drive files in the UI.

## 3. Drive wiring sheet

**Home → View entire folder** opens [WEBSITE](https://drive.google.com/drive/folders/1ACP5xm7NUdgXR7Go0sUV_5lULXVKGzrF?usp=sharing). The updated sharing link was readable on 5 December. The four direct children are named exactly `SEM 1`, `SEM 2`, `SEM 3`, and `sem 4`. The Semester 3 root matches the ID the site already uses. Use the [button-to-URL catalog](research/drive-map.json) and the [observed folder tree](research/folder-inventory.json). No further folder discovery is needed for this milestone.

| Student location or action | Catalog field to use |
|---|---|
| Semester entrance → header Drive button | `rootUrl` |
| Subject list, or Semester 3 exam picker → header Drive button | Selected semester’s `folderUrl` |
| Subject overview → header Drive button | Selected subject’s `driveUrl` |
| Notes or PYQs → browse resource folder | Respectively `notesActionUrl` or `pyqsActionUrl` |
| Individual indexed note or question → original file | The record’s verified file link or file ID |

**Semester 4:** Each of the five subjects now has separate `Notes` and `PYQ's` folders. Use the subject URL for its overview, the Notes URL for **Open notes in Drive**, and the PYQ URL for **Open papers in Drive**. Keep both indexed counts at zero. The five rows below give all ten resource destinations.

**Abbreviations:** Use the screenshot title in the website UI and the folder name only for Drive mapping. In particular, Semester 2’s `ELCS` maps to English for Skill Enhancement, `EG-CAD` to Engineering Graphics and Computer Aided Drafting, and `ODEVC` to Ordinary Differential Equations and Vector Calculus. Semester 4’s `COSM` maps to Computer oriented Statistical Methods.

### Semester 1 · [semester folder](https://drive.google.com/drive/folders/11_vmk8TTRl-_cQZLKqR3XPtV0e674KbF)

| Course on website | Folder name on Drive | Subject header | Notes action | PYQ action |
|---|---|---|---|---|
| Matrices and Calculus | Matrices and Calculus | [Subject](https://drive.google.com/drive/folders/1aYr9o4gAQqJ_SshE2MLyQQebhIHEj4jA) | [Notes](https://drive.google.com/drive/folders/10MxUyh-ten3EZk3GLgoZDy3Kmg7cNGU1) | [PYQs](https://drive.google.com/drive/folders/1jOZvS94xQz8314_dr7HfyPbrZm0x-44d) |
| Engineering Chemistry | Engineering Chemistry | [Subject](https://drive.google.com/drive/folders/1JRFIEewTDOdtcXM7QZc-mvK-GCG-W1gM) | [Notes](https://drive.google.com/drive/folders/1boDk6AJOWmwxdzA_9R7-wB-VelDaIqFx) | [PYQs](https://drive.google.com/drive/folders/1NEKsnx9Z2I7cbvnTkRmlAzOLLAES8Tae) |
| Basic Electrical Engineering | Basic Electrical Engineering | [Subject](https://drive.google.com/drive/folders/1cysjUEi81LJaUaC9QCYdMMSUqSHaFxPQ) | [Notes](https://drive.google.com/drive/folders/1carFdwtf2sM8mWZK7ATPfQQc3YaFT1s8) | [PYQs](https://drive.google.com/drive/folders/19PxhnAD6HQI_2EPsPXFQr2pmZmNeCvI-) |
| Electronic Devices and Circuits | Electronic devices and Circuits | [Subject](https://drive.google.com/drive/folders/1l_cFSsfvwhEtmBne427-fSDcpOQCQ8rN) | [Notes](https://drive.google.com/drive/folders/15k7osxmlsK60m_Krz48D4NN04gAHf0VX) | [PYQs](https://drive.google.com/drive/folders/1P7lsriFs5WZohacW8SINJ3ZceLZJ6fqD) |
| Programming for Problem Solving (PPS) | Programming for Problem Solving | [Subject](https://drive.google.com/drive/folders/1l1sUY5YX0IwU0IG-KIb82NJT8iQLswMU) | [Notes](https://drive.google.com/drive/folders/1gjWkFhu5p0Nfa1fc5UxTOKw9KoNAlcNx) | [PYQs](https://drive.google.com/drive/folders/1Qak8v8-wRgIcsRXglZyzS4fOl_QNLqVR) |

### Semester 2 · [semester folder](https://drive.google.com/drive/folders/1e3nXCGZOJCMnV3NWg8F0gD0UFpiae0lZ)

| Course on website | Folder name on Drive | Subject header | Notes action | PYQ action |
|---|---|---|---|---|
| Ordinary Differential Equations and Vector Calculus | ODEVC | [Subject](https://drive.google.com/drive/folders/1kRGJa8EkQvXvxpc6QV7QlHILqlRyp4i5) | [Notes](https://drive.google.com/drive/folders/1QWZdyAw1rwIHtOi7yo77L-yxqjlDhTYn) | [PYQs](https://drive.google.com/drive/folders/13KmCZAxOrC5cg7SrQoK4TaN7iAV8c6xU) |
| Advanced Engineering Physics | Advanced Engineering Physics | [Subject](https://drive.google.com/drive/folders/1so-gVA08tsVTzUvUJH9Aie47oi-9V3Y3) | [Notes](https://drive.google.com/drive/folders/1dBqc_yoD7wcrHiK0GLZ0r10_MOwISG_b) | [PYQs](https://drive.google.com/drive/folders/1B6B0_yY0DN7JPMj9lMEXmMFaj1boKkED) |
| Engineering Graphics and Computer Aided Drafting | EG-CAD | [Subject](https://drive.google.com/drive/folders/1RneKBVk0nbOQQur5MyxUmwwN1LsmRxqA) | [Notes](https://drive.google.com/drive/folders/15e4f175zjIsz4yHdzWVe0Mk7hv_Vappl) | [PYQs](https://drive.google.com/drive/folders/1rzfPHmylh6j4UaC44J9spkqWsEeLzsxX) |
| English for Skill Enhancement | ELCS | [Subject](https://drive.google.com/drive/folders/1kgR99XpMXkQL31EyNjxEO6tXR_SzmV-k) | [Notes](https://drive.google.com/drive/folders/1Z8xERLff6DMAuyi-ma1kvIyUEwtdebxx) | [PYQs](https://drive.google.com/drive/folders/1zw_emXnvPjvDndW4eUj55c1g1c-rOM1h) |
| Data Structures | Data Structures | [Subject](https://drive.google.com/drive/folders/1UVOXrl9Bzg64C6u-pqFVqxJR43XQjHRs) | [Notes](https://drive.google.com/drive/folders/1HpMhcYkMdhNPpjjqC7f3CLO_rTMJePZH) | [PYQs](https://drive.google.com/drive/folders/1-WY-QfMTQUp3QXxbaA-FMQGDE7eF2UcO) |

### Semester 4 · [semester folder](https://drive.google.com/drive/folders/1F2NJHv9Wlxy1LidxsZrYf7gIQfwd3rYe)

| Course on website | Folder name on Drive | Subject header | Notes action | PYQ action |
|---|---|---|---|---|
| Computer oriented Statistical Methods | COSM | [Subject](https://drive.google.com/drive/folders/1Ex4_6P9qhT4EMnfmtfqH4nDnkIOZzvgH) | [Notes](https://drive.google.com/drive/folders/13IBlUv8lnK59yuWNKvEYygAyAqgUCmAV) | [PYQs](https://drive.google.com/drive/folders/1s2PYoaVzbD361RCi1J-Po6tVvXSKxAKa) |
| Operating Systems | Operating Systems | [Subject](https://drive.google.com/drive/folders/1aPiNSEMCE0Ta7ZdvmGtpW3cWur05C38L) | [Notes](https://drive.google.com/drive/folders/1OvFFM1PQnW1PJNXC4lnS6QZIqm1YXtaC) | [PYQs](https://drive.google.com/drive/folders/1q8SP6ZK-UQ3LNdezkjuFxCzJLWMT5Amz) |
| Algorithm Design and Analysis | Algorithm Design and Analysis | [Subject](https://drive.google.com/drive/folders/18q64bacQNzNa5pO-0qrFfRfEkK2Y_qWl) | [Notes](https://drive.google.com/drive/folders/1o-QMb4AWWBHwfb8A-HZ7j13cmh7lY2d8) | [PYQs](https://drive.google.com/drive/folders/1X5caFHaUaMjekQxvneCkSHiZueeJPaMq) |
| Computer Networks | Computer Networks | [Subject](https://drive.google.com/drive/folders/1ouJuCSBhVv9oJcRa3yRb7sKGCW6Dn7eu) | [Notes](https://drive.google.com/drive/folders/1IhsJQMIYrej_k2CXbitRplpp_l_4Ucsr) | [PYQs](https://drive.google.com/drive/folders/1b_E4-JGgmq6qQfKOu8BWjZe6Xt1RvzBf) |
| Machine Learning | Machine Learning | [Subject](https://drive.google.com/drive/folders/1zeVCvVFMkpwL2Q1kgtTKctzKCzwhsexB) | [Notes](https://drive.google.com/drive/folders/1d55oR2e2aGyFkH9WK7OjOZsu4b37fu9i) | [PYQs](https://drive.google.com/drive/folders/1B_YfJHpIdNhf-PwkIOfQ9l2jvgEOdjkE) |

### Semester 3 · [semester folder](https://drive.google.com/drive/folders/1v_S2vjhz1mAkgfUk1WHkxIcyEMS_RlNr)

| Course on website | Folder name on Drive | Subject header | Notes action | PYQ action |
|---|---|---|---|---|
| Discrete Mathematics | D.M | [Subject](https://drive.google.com/drive/folders/1x4QjKc-CXLoCSDTqi6H2NUCtExuBkAMU) | [Notes](https://drive.google.com/drive/folders/1XXvoFAhADv1nh8oteiHOTj1mZ2f72fIM) | [PYQs](https://drive.google.com/drive/folders/1R2m69P_aU-IM6wEwIsbwGjKisdk5_xwY) |
| Computer Organization & Architecture | C.O.A | [Subject](https://drive.google.com/drive/folders/1axgSIkJ5-WfD_xZpna8KFKnNxcaZ0AyX) | [Notes](https://drive.google.com/drive/folders/1MmMPtCuHP-4M5HcofAwPSVCIXW0Bt55x) | [PYQs](https://drive.google.com/drive/folders/1r6_ozXzyg84zHCji99-cAujgoie1S7IS) |
| Object-Oriented Programming through Java | O.O.P | [Subject](https://drive.google.com/drive/folders/1WbWPKT2RWOdEQttkny0cwTHYTM4g62vP) | [Notes](https://drive.google.com/drive/folders/1V066YGywMdVNPIX1JJ1UEvehlS25C9qx) | [PYQs](https://drive.google.com/drive/folders/16QBJQtBuAzWcczlPRReXgeAPXzd0E3Ab) |
| Database Management Systems | DBMS | [Subject](https://drive.google.com/drive/folders/1Af4RdwkOHfK-lM8SuNoeao0aPYiIf6hc) | [Notes](https://drive.google.com/drive/folders/1DCTxebYJ3A3H2MMmZxNQEdYP-PS6w7jJ) | [PYQs](https://drive.google.com/drive/folders/1z13uEkpnbrP3vcKzdHp1VXzekcYx1oCk) |
| Software Engineering | S.E | [Subject](https://drive.google.com/drive/folders/16MpaH50OsmOKyAse1V5oQB7vdDqKYQqX) | [Notes](https://drive.google.com/drive/folders/1kovfVmnjEm5_lF_OzAJXGB04netXHIMT) | [PYQs](https://drive.google.com/drive/folders/1Z10FnEOqw_lIvkt3XtAyhurcP0aWerKv) |
| Environmental Studies | ES | [Subject](https://drive.google.com/drive/folders/1jQq2Qr0cTHYbun0gyx1yU7wmRkwjxYi0) | [Notes](https://drive.google.com/drive/folders/12C_bD_zCLFly1EobW9cFsmZ5PlW9PN3A) | [PYQs](https://drive.google.com/drive/folders/1FCUxrLxzXfxVwUAoVCZyERUemeR46S15) |
| Innovation and Entrepreneurship | I&E | [Subject](https://drive.google.com/drive/folders/1WHMeVXQY0TlxZm6F4HX0YQisRSniPdUi) | [Notes](https://drive.google.com/drive/folders/1Ac3gEX38khTx85EGXGqoXxUPjwkJKcOx) | [PYQs](https://drive.google.com/drive/folders/1hP_hR8JKoRgJDOuDXcZne5PAzME5QDji) |

## 4. Preserve the existing site

Keep the name **MGIT PYQ Hub**, header layout, theme switch, Drive action, install control, breadcrumb row, arrow controls, typography, soft pink/blue/lavender surfaces, and dark theme. Change the small semester subtitle to match the current screen; the shared entrance must not identify every visitor as Semester III. Long course titles such as Engineering Graphics and Computer Aided Drafting must wrap without squeezing the icon or covering the count badges.

Use the footer already in `index.html` as the implementation reference for screenshot 4. Keep its rounded pastel gradient box and its centered rows: **Got an idea? Help improve it** (existing WhatsApp link), **Made by Amaan** (existing LinkedIn link and gradient name), then **Add to Home Screen** and **Rate now** (existing Tally link). Keep the floating **AI Help** control in its current position and preserve install behavior on installed devices. Reuse this single footer across all semesters. Compare the phone rendering against the screenshot, including button spacing and the clearance around AI Help.

Retain Semester 3’s question search and filters, chapter accordions, stored solutions, direct paper links, Ask with AI provider chooser and clipboard fallback, note reader, exam-specific practice and flashcards, saved progress, theme, and PWA/offline behavior. Keep its latest I&E class notes. The November celebration expired at the end of December 2, 2026 (India time); the expansion must not reset its storage marker or restart the campaign.

## 5. Code map and implementation sequence

Work in **`CSE-III-sem`**, the repository with the website, rather than the parent workspace or its similarly named sibling. The checkout inspected for this handoff was `main` at `486720e`. Inspect the current head before starting. Read `AGENTS.md`, `.agents/skills/mgit-pyq-hub/SKILL.md`, and `MGIT_PYQ_HUB_MASTER_SPEC.md` for existing content and preservation rules.

| Area | Where to look | Required change or regression risk |
|---|---|---|
| Page shell and navigation | `index.html`, `app.js`: `showExamSelector`, `setExam`, `selectSubject`, `pushAppState`, `popstate` handling | Add the semester entrance and carry semester identity through history and view restoration. Preserve existing Semester 3 navigation. Interpret older supported study states lacking a semester as Semester 3. |
| Resource views and Drive | `app.js`: `showNotesView`, `showPyqsView`, `updateTopDriveBtnLabel`, `DRIVE_ROOT_URL`, per-item Drive actions | Derive destination and count from the selected semester and subject. Audit other fallback links, including empty views. Clear stale subject, filter, and loading state when switching semesters. |
| Course data and generation | `pyq-data.js`, `scripts/split-runtime-data.js`, `data/pyq-runtime.js`, `data/questions/`, `data/solutions/`, `scope-map.js` | Keep the existing Semester 3 bank separate. Introduce a small semester catalog for the new rows. Do not put new empty courses into the Semester 3 generator’s flat global subject list. Do not edit generated output without updating its source. |
| Notes and practice | `notes-content-index.js`, `notes-summaries.js`, `notes-content.js`, `practice-runner.js`, `activity-tracker.js`, `data/*-practice.js` | Preserve lazy loading and existing progress keys. Empty PPS/other views must not fetch a Semester 3 bank or display its quizzes, notes, or mastery figures. Namespace any new semester-specific state. |
| AI | `app.js`, `api/gemini.js` | The assistant currently has Semester III context. Retain the shared AI button. When opened in a new semester, pass the correct semester and subject to the server; a PPS question must not be labeled or rejected as outside Semester III. Keep credentials server-side. |
| Theme and PWA | `style.css`, `css/study-library.css`, `css/theme-dark.css`, `theme.js`, `manifest.webmanifest`, `sw.js`, `version.json`, `pwa-install.js` | Reuse existing components and align site-wide metadata with the expanded audience. Cache any new shell asset, update the cache version, and keep large banks on demand. |
| Local serving and packaging | `server.js`, `.vercelignore`, `vercel.json`, `package.json` | The local server has a public-file allowlist. Put a new catalog under its permitted data path or deliberately update the allowlist. Check for 404s and deployment exclusions. Local review is the delivery target. |

### First complete vertical slice: PPS

| Action | Expected visible result | Check before moving on |
|---|---|---|
| Open a fresh home URL | Semester 1 and Semester 3, then Upcoming with Semester 2 and Semester 4 | Header Drive opens WEBSITE. A previous exam choice must not skip this entrance. |
| Open Semester 1 | Five courses in curriculum order | Header Drive opens SEM 1. No Mid-1 chooser and no Semester 3 question downloads. |
| Choose PPS | Full course title, Notes and PYQs, both counts zero | Header opens the Programming for Problem Solving subject folder. |
| Open PYQs | Short empty-index message and **Open PPS papers in Drive** | The action opens the PPS PYQ subfolder. The in-site list stays empty. |
| Switch to Notes | PPS Notes view, zero indexed, working Notes folder action | Notes and PYQs resolve to different IDs. Refresh restores the active study screen. |
| Return Home, choose Semester 3 → Mid-2 → DM | Existing scoped DM resources | Breadcrumb, filters, counts and Drive targets all refer to DM; PPS state has been cleared. |

**Router detail.** The current app uses browser history with a shared base pathname. Extend both `pushAppState` and `replaceAppState`, and restore from `popstate` without creating another entry. On reload use the recognized history entry; on a fresh visit to the root show the four semester cards. The existing Home breadcrumb calls `showExamSelector`; split that destination from “Change exam.” Validate the restored subject against its semester. Preserve the meaning of existing storage keys such as `mgit_active_exam` and `mgit_study_progress_v1`.

**Data detail.** Store the course display name separately from the Drive folder name. Render the cards in `homeOrder` and group them by `homeGroup`. All 15 new subjects have dedicated Notes and PYQ action URLs. Use the folder URL for navigation and indexed records for the counter; neither depends on the other.

**Suggested implementation order**

1. Capture the current light/dark home, subject cards, and footer. Record a working Semester 3 journey before changing navigation.
2. Add one declarative semester registry with a stable ID, display name, group (primary/upcoming), semester folder, and subjects. Keep each subject’s display name, folder, notes destination, papers destination, and content arrays together. Give the Semester 3 entry an adapter to the existing exam flow. Render the four landing cards from this registry.
3. Make the resource screens handle an empty catalog as a normal state. Compute counts from indexed records, display the two cards, and expose verified links independently of counts. Do not render year filters, solution actions, quiz launchers, or skeleton loaders for nonexistent records. Keep the underlying screens ready for real entries.
4. Update header links, breadcrumbs, browser history, selected exam, saved preferences, and keyboard focus together. If an asynchronous Semester 3 load finishes after a student switches to PPS, discard the stale result. A fresh root visit must still show all four semesters.
5. Finish visual refinement, regression checks, and the folder audit. Fix failures and repeat the affected flows before handing over the branch.

## 6. Branch, local preview, and review boundary

**Antigravity: create a dedicated branch before editing application code.** From the website repo, inspect `git status --short --branch`, `git remote -v`, and `git branch -vv`. Preserve unrelated work. Starting from the current approved `main` baseline, run `git switch -c feat/multi-semester-hub`. If that branch already exists, inspect its diff and resume it only if it belongs to this task. Keep changes and any commits on the feature branch. Do not force-reset a checkout to make it clean.

Use the existing Node workflow. Run `npm run verify`; if the Semester 3 data source changed intentionally, regenerate via `npm run build:runtime-data` and review the generated diff. Start `node server.js` from this repo and open [the default local preview](http://127.0.0.1:5050/). If that port is occupied, set `$env:PORT = '5064'` in PowerShell before starting it and provide the actual URL. Confirm an HTTP response, open the student flow in a browser, and leave the preview running for Amaan.

**Stop after local handoff.** No merge to `main`, production deploy, or branch cleanup during this milestone. After Amaan explicitly requests the merge, recheck the diff against current `main`, resolve conflicts, repeat the acceptance flows, and merge only the reviewed work. For the later cleanup, inventory local and remote branches, identify merged branches belonging to this work and report unrelated/unmerged branches separately. Remove only the agreed branches after the merge is confirmed. Preserve `main`, unrelated features and unmerged commits.

## 7. Acceptance checks and evidence to return

| Pass | What to exercise | Pass condition |
|---|---|---|
| Navigation | Fresh visit; Semester 1 → PPS → PYQs; switch to Notes; browser Back/Forward and reload; switch to Semester 2 and 4 | Exactly two primary and two Upcoming cards in order. Each new catalog has its five named subjects. Header and breadcrumb always reflect the active screen. |
| Contents and destinations | All 15 new subject overviews and both resource views per subject; header link at each level | All 30 resource counts begin at zero. Verified links point to the proper folders. Report missing access or URLs by subject and action; a null link is not a completed link check. |
| Semester 3 parity | Each exam scope; DM question search → open a unit → saved solution → Ask with AI; open and search a note; launch a Mid-1 quiz and Semester End flashcards; open I&E class notes | Existing scope, counts, files, provider choices and saved progress still work. As a baseline, the current seven question files total 2,370 entries. Zero indexed PYQs for I&E does not mean zero I&E notes. |
| Visual and accessible interaction | 320px, 390px, tablet and desktop; light/dark; keyboard-only; reduced motion | Full course names and links are readable. Tiles have visible focus. No horizontal overflow. Header, footer and floating AI match the existing site; install/rating/feedback remain usable. |
| Loading and persistence | Browser network/console, new and returning user, refresh after a service-worker update, offline after an initial visit | Home and empty semester screens do not fetch the legacy 10 MB source bank. No broken asset requests or uncaught errors. Cached content behaves sensibly and an unavailable external Drive link is described honestly. |

Refine in **three passes**: first routing/data, then visual/accessibility, then end-to-end regression on a fresh browser profile and a returning one. For every failure, record the route, expected result and actual result, fix it, and rerun that path. Return the branch name and base commit, local URL and restart command, a concise change summary, screenshots of the entrance/PPS/footer at phone and desktop widths, and a checklist distinguishing passed checks from any outstanding folder access. End with the branch ready for Amaan’s local review.
