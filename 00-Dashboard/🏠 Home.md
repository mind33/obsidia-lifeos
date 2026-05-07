---
cssclasses: [dashboard, home]
tags: [dashboard]
---

# 🏠 Life OS — Home

> *"The secret of getting ahead is getting started."*

---

## ⚡ Quick Capture

> [!tip] Capture anything instantly
> Use `Alt+A` to open QuickAdd for tasks, ideas, notes, books, and projects.

| Action | Shortcut |
|--------|----------|
| 📝 Quick Note | `Alt+A` → Quick Note |
| ✅ Add Task | `Alt+A` → Quick Task |
| 💡 Log Idea | `Alt+A` → Capture Idea |
| 📅 Open Today | `Alt+J` |
| 📚 New Book | `Alt+A` → New Book Note |

---

## 📅 Today

```dataview
TABLE WITHOUT ID
  ("[[06-Journal/Daily/" + dateformat(date(today), "yyyy-MM-dd") + "]]") AS "📓 Today's Journal",
  dateformat(date(today), "EEEE, MMMM d, yyyy") AS "Date"
LIMIT 1
```

### 🔥 Today's Tasks
```tasks
not done
due today
sort by priority
limit 10
```

### ⏰ Overdue
```tasks
not done
due before today
sort by due
limit 5
```

---

## 🚀 Active Projects

```dataview
TABLE status, progress + "%" AS Progress, target-date AS "Due", next-action AS "Next Action"
FROM "03-Projects/Active"
WHERE status != "completed"
SORT priority DESC
LIMIT 8
```

---

## 🎯 Goals Dashboard

```dataview
TABLE area AS Area, progress + "%" AS Progress, target-date AS "Target", status AS Status
FROM "07-Goals"
WHERE status = "active"
SORT area ASC
```

---

## 📚 Currently Reading

```dataview
TABLE author AS Author, progress + "%" AS Progress, genre AS Genre
FROM "05-Knowledge/Books"
WHERE status = "reading"
SORT date-started DESC
```

---

## 📥 Inbox (Process These!)

```dataview
TABLE date AS "Captured", type AS Type
FROM "01-Inbox"
WHERE processed != true
SORT date DESC
LIMIT 10
```

---

## 🗺️ Navigate

| | | |
|--|--|--|
| [[00-Dashboard/📊 Projects Dashboard\|🚀 Projects]] | [[00-Dashboard/🎯 Goals Dashboard\|🎯 Goals]] | [[00-Dashboard/📚 Knowledge Dashboard\|📚 Knowledge]] |
| [[00-Dashboard/📅 Weekly Dashboard\|📅 Weekly]] | [[00-Dashboard/✅ Tasks Dashboard\|✅ Tasks]] | [[00-Dashboard/🌡️ Life Balance\|🌡️ Life Balance]] |
| [[02-Areas/Health/Health Dashboard\|🏥 Health]] | [[02-Areas/Finance/Finance Dashboard\|💰 Finance]] | [[09-Habits/Habit Tracker\|✅ Habits]] |

---

## 🌤️ Areas of Life

```dataview
TABLE current-score + "/10" AS Score, vision AS Vision
FROM "02-Areas"
WHERE type = "area"
SORT current-score ASC
```
