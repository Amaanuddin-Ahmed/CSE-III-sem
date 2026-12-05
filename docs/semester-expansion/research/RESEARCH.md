# Research checkpoint | 5 December 2026

Start with the [implementation README](../README.md). This file records where the requirements and link values came from so another session can resume without the chat.

| Evidence | Saved source | How to use it |
|---|---|---|
| Required course names and display order | [Semester 1](semester-1.png), [Semester 2](semester-2.png), [Semester 4](semester-4.png) | Match each semester heading before transcribing. These are course lists, not evidence of Drive folder names, resource counts, or available papers. |
| Existing footer appearance | [Owner’s screenshot](footer.png) | Compare the panel, feedback button, attribution and lower row of controls. Use the existing working links and handlers in the repo. |
| Destinations and source status | [Drive map](drive-map.json) | Contains the owner’s root, 4 semester records, 22 subject records, and separate subject/Notes/PYQ fields. Semester 3 is cross-checked with the app. All five Semester 4 subjects now have distinct Notes and PYQ child links. |
| Runtime and regressions | Website repo at commit `486720e` | Semester 3 question files: DM 471, COA 477, OOPJ 603, DBMS 363, SE 379, ES 77, IE 0. These are indexed **questions**, not unique papers. Recalculate if the baseline changes. |

## Completed Drive inventory

The updated sharing link opened WEBSITE and exposed all four semester folders on 5 December 2026. This supersedes the earlier sign-in result. The [folder inventory](folder-inventory.json) stores the full observed folder path and ID and its count of direct files and folders. The [signed-out URL check](student-link-check.json) records the final host, page title and HTTP status for each folder. The initial check covered 61 folder pages; the Semester 4 recheck adds ten resource folders. See the report for the results. File downloads, scan contents and future sharing settings are outside that check.

| Scope | Direct findings | Website consequence |
|---|---|---|
| Root | 4 semester folders | Use the four recorded IDs. |
| Semester 1 | 5 subjects, 10 dedicated resource folders | Wire both destinations separately. PPS is link-only. Defer OCR and extraction. |
| Semester 2 | 5 subjects, 10 dedicated resource folders | Follow the saved abbreviation-to-course mapping. |
| Semester 3 | 7 subjects, 14 dedicated resource folders | Keep current runtime data and bindings. |
| Semester 4 | 5 subjects, 10 dedicated resource folders | Bind each resource screen to its own child folder. The subject overview uses the parent. |

## How to resume or update the inventory

Start with the URL catalog. Each subject has a stable course key, a visible title, a Drive folder name and explicit action URLs. In Semester 4, notesActionUrl equals notesUrl and pyqsActionUrl equals pyqsUrl. All ten action URLs are distinct. No input from the owner is required to implement the present navigation.

If new resources arrive, list the affected subject again and record the observed parent, folder ID and URL. Change only the affected assignments. Check student access, then update the JSON, README row and verification date together. An uploaded image changes the Drive inventory only; publish a question count only after an authentic record is indexed. The saved screenshots and this catalog are enough to resume without access to the original chat.
