---
cssclasses: [dashboard]
tags: [dashboard]
---

# 🎯 Goals Dashboard

[[00-Dashboard/🏠 Home|← Home]]

---

## 🌟 Annual Goals

```dataview
TABLE 
  area AS "Area",
  progress + "%" AS "Progress",
  metric AS "Metric",
  current-value + " → " + target-value AS "Progress Value",
  target-date AS "Target",
  status AS "Status"
FROM "07-Goals/Annual"
WHERE year = date(today).year
SORT area ASC
```

---

## 📆 Quarterly Goals

```dataview
TABLE 
  area AS "Area",
  progress + "%" AS "Progress",
  target-date AS "Target",
  next-action AS "Next Action"
FROM "07-Goals/Quarterly"
WHERE status = "active"
SORT target-date ASC
```

---

## 🗓️ Weekly Goals

```dataview
TABLE 
  area AS "Area",
  progress + "%" AS "Progress",
  target-date AS "Target"
FROM "07-Goals/Weekly"
WHERE status = "active"
SORT target-date ASC
```

---

## 🏆 Completed Goals

```dataview
TABLE 
  area AS "Area",
  type AS "Type",
  date-completed AS "Completed"
FROM "07-Goals"
WHERE status = "completed"
SORT date-completed DESC
LIMIT 10
```

---

## 🎯 Goal-Linked Tasks

```tasks
not done
tags include #goal
sort by priority
sort by due
```

---

## 📊 Goals by Area

```dataview
TABLE rows.file.link AS Goals, rows.progress AS Progress
FROM "07-Goals"
WHERE status = "active"
GROUP BY area
```
