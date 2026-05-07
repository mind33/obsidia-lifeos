---
cssclasses: [dashboard]
tags: [dashboard]
---

# 🚀 Projects Dashboard

[[00-Dashboard/🏠 Home|← Home]]

---

## 📊 Overview

```dataview
TABLE WITHOUT ID
  length(filter(rows, (r) => r.status = "active")) AS "🟢 Active",
  length(filter(rows, (r) => r.status = "on-hold")) AS "🟡 On Hold",
  length(filter(rows, (r) => r.status = "someday")) AS "⚪ Someday",
  length(filter(rows, (r) => r.status = "completed")) AS "✅ Completed"
FROM "03-Projects"
GROUP BY "Projects"
```

---

## 🟢 Active Projects

```dataview
TABLE 
  status AS Status,
  area AS Area,
  priority AS Priority,
  progress + "%" AS Progress,
  target-date AS "Due Date",
  next-action AS "Next Action"
FROM "03-Projects/Active"
WHERE status = "active"
SORT priority DESC, target-date ASC
```

---

## 🔥 High Priority Tasks Across Projects

```tasks
not done
tags include #project
priority is high
sort by due
limit 15
```

---

## 🟡 On Hold

```dataview
TABLE area AS Area, priority AS Priority, date-created AS "Created"
FROM "03-Projects/Active"
WHERE status = "on-hold"
SORT date-created DESC
```

---

## ⚪ Someday / Maybe

```dataview
TABLE area AS Area, date-created AS "Added"
FROM "03-Projects/Someday"
SORT date-created DESC
```

---

## ✅ Recently Completed

```dataview
TABLE area AS Area, date-completed AS "Completed", outcome AS Outcome
FROM "03-Projects/Completed"
SORT date-completed DESC
LIMIT 10
```

---

## 📋 All Project Tasks

```tasks
not done
path includes 03-Projects
sort by priority
sort by due
```
