---
cssclasses: [dashboard]
tags: [dashboard]
---

# 📅 Weekly Dashboard

[[00-Dashboard/🏠 Home|← Home]]

---

## 🗓️ This Week

```dataview
TABLE WITHOUT ID dateformat(date(today), "EEEE, MMMM d") AS "Today", dateformat(date(today) - dur(date(today).weekday + "days"), "MMM d") + " – " + dateformat(date(today) - dur(date(today).weekday + "days") + dur("6 days"), "MMM d, yyyy") AS "This Week"
LIMIT 1
```

### 📓 Daily Journals This Week
```dataview
TABLE mood, energy, file.size AS "Length (chars)"
FROM "06-Journal/Daily"
WHERE date >= date(today) - dur("7 days")
SORT date DESC
```

---

## ✅ This Week's Tasks

### Today
```tasks
not done
due today
sort by priority
```

### Rest of Week
```tasks
not done
due after today
due before in 6 days
sort by due
```

---

## 🚀 Projects — This Week's Focus

```dataview
TABLE next-action AS "Next Action", progress + "%" AS Progress, target-date AS Due
FROM "03-Projects/Active"
WHERE status = "active"
SORT priority DESC
LIMIT 5
```

---

## 🎯 Weekly Goals

```dataview
TABLE area AS Area, progress + "%" AS Progress
FROM "07-Goals/Weekly"
WHERE status = "active"
```

---

## 📚 Reading This Week

```dataview
TABLE author AS Author, pages-read AS "Pages Read", progress + "%" AS Progress
FROM "05-Knowledge/Books"
WHERE status = "reading"
```

---

## 🔁 Weekly Review

[[06-Journal/Weekly/|→ Open Weekly Reviews Folder]]

> Use `Alt+Shift+W` to create this week's review note.

---

## 📊 Habits This Week

[[09-Habits/Habit Tracker|→ Open Habit Tracker]]
