---
type: inbox-index
tags: [inbox]
---

# 📥 Inbox

> **The inbox is temporary.** Everything captured here should be processed within 48 hours.
> Goal: **Inbox Zero** — every note gets a home.

---

## 📋 Processing Protocol (GTD-style)

For each item in the inbox, ask:

1. **What is it?** — Understand what you captured
2. **Is it actionable?** 
   - **No** → Archive to Knowledge / Resources, or delete
   - **Yes** → Continue below
3. **What's the next action?**
   - **< 2 minutes** → Do it now
   - **Someone else** → Move to Waiting For
   - **Specific date** → Schedule it (add 📅 to task)
   - **Someday** → Add to Projects/Someday
   - **Project** → Move to 03-Projects/Active
4. **Move the note** to its proper home

---

## 🗂️ Where Things Go

| Type | Destination |
|------|------------|
| Task / To-do | `08-Tasks/Task Inbox.md` |
| Project idea | `03-Projects/Someday/` |
| Book to read | `05-Knowledge/Books/` |
| Article/resource | `04-Resources/` |
| Research | `05-Knowledge/Research/` |
| Concept/idea | `05-Knowledge/Concepts/` |
| Goal idea | `07-Goals/` |
| Reference info | `02-Areas/` relevant area |

---

## 📊 Inbox Contents

```dataview
TABLE date AS "Captured", type AS Type, processed AS "Processed?"
FROM "01-Inbox"
WHERE file.name != "README"
SORT processed ASC, date DESC
```
