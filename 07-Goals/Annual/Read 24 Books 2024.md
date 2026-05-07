---
title: Read 24 Books
area: Personal-Growth
type: annual-goal
status: active
progress: 8
target-date: 2024-12-31
date-created: 2024-01-01
why: Reading is the fastest way to learn from people smarter than me and compress decades of experience into hours
tags:
  - goal
  - learning
  - reading
year: 2024
metric: Books read
current-value: 10
target-value: 24
---

# Read 24 Books in 2024

> [!goal] Goal Overview
> **Area:** Personal Growth | **Status:** Active | **Progress:** 8%  
> **Target:** Dec 31, 2024 | **Metric:** 2 / 24 books

---

## 🎯 Goal Statement

**I will** read 24 books **by** December 31, 2024  
**measured by** completing 2 books per month, logged in my knowledge vault.

---

## 💡 Why This Matters

Reading is the highest ROI activity for personal growth. 24 books = 2/month = ~15 pages/day.  
Leaders are readers. I want to compress decades of others' experience into hours.

---

## 🗺️ Milestones

| Milestone       | Target Date   | Status         | Progress |
| --------------- | ------------- | -------------- | -------- |
| 25% — 6 books   | Mar 31, 2024  | 🟡 In progress | 2/6      |
| 50% — 12 books  | Jun 30, 2024  | 🟡 In progress | 0/12     |
| 75% — 18 books  | Sep 30, 2024  | ⬜ Not started  | 0/18     |
| 100% — 24 books | Dec 31, 2024  | ⬜ Not started  | 0/24     |

---

## 📋 Books Completed

```dataview
TABLE author AS Author, date-finished AS Finished, rating AS "⭐", genre AS Genre
FROM "05-Knowledge/Books"
WHERE status = "completed" AND year(date-finished) = 2024
SORT date-finished ASC
```

---

## 📚 Reading Queue

```dataview
TABLE author AS Author, genre AS Genre, recommended-by AS "Rec. By"
FROM "05-Knowledge/Books"
WHERE status = "to-read"
SORT date-created ASC
LIMIT 6
```

---

## 📋 Action Plan

### Weekly Commitments
- Read 15 pages every morning before checking phone
- Read 15 pages before bed instead of scrolling
- Finish current book before starting next

### Daily Habits Supporting This Goal
- 📚 Read 30 min (morning)
- 📚 Read 30 min (evening)
