---
cssclasses: [dashboard]
tags: [dashboard]
---

# 🌡️ Life Balance Dashboard

[[00-Dashboard/🏠 Home|← Home]]

---

## 🎡 Life Wheel

```dataview
TABLE 
  current-score + " / 10" AS "Score",
  vision AS "Vision"
FROM "02-Areas"
WHERE type = "area"
SORT current-score ASC
```

> 💡 Update your scores monthly in each Area note. Aim for balance, not perfection.

---

## 🏥 Health & Fitness

```dataview
TABLE status AS Status, progress + "%" AS Progress, target-date AS Target
FROM "07-Goals"
WHERE area = "Health" AND status = "active"
SORT target-date ASC
```

```tasks
not done
tags include #health
sort by due
limit 5
```

[[02-Areas/Health/Health Dashboard|→ Open Health Dashboard]]

---

## 💰 Finance

```dataview
TABLE status AS Status, progress + "%" AS Progress
FROM "07-Goals"
WHERE area = "Finance" AND status = "active"
```

```tasks
not done
tags include #finance
sort by due
limit 5
```

[[02-Areas/Finance/Finance Dashboard|→ Open Finance Dashboard]]

---

## 💼 Career

```dataview
TABLE status AS Status, progress + "%" AS Progress, target-date AS Target
FROM "07-Goals"
WHERE area = "Career" AND status = "active"
```

```tasks
not done
tags include #career
sort by due
limit 5
```

---

## 🧠 Personal Growth

```dataview
TABLE status AS Status, progress + "%" AS Progress
FROM "07-Goals"
WHERE area = "Personal-Growth" AND status = "active"
```

---

## 💞 Relationships

```dataview
TABLE status AS Status, progress + "%" AS Progress
FROM "07-Goals"
WHERE area = "Relationships" AND status = "active"
```

---

## 📊 Monthly Life Balance Log

| Month | Health | Finance | Career | Learning | Relationships | Wellbeing | Avg |
|-------|--------|---------|--------|----------|---------------|-----------|-----|
| | | | | | | | |
| | | | | | | | |

*Update this monthly during your Monthly Review.*
