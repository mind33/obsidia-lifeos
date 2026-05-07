---
title: Personal-Growth
type: area
status: active
current-score: 8
ideal-score: 10
vision: Continuously evolving — smarter, wiser, calmer, and more effective than yesterday
tags: [area, personal-growth, learning]
---

# 🧠 Personal Growth

[[00-Dashboard/🏠 Home|← Home]]

---

## 🎯 Growth Goals

```dataview
TABLE progress + "%" AS Progress, target-date AS Target, metric AS Metric
FROM "07-Goals"
WHERE area = "Personal-Growth" AND status = "active"
SORT target-date ASC
```

---

## 📚 Reading

```dataview
TABLE author, progress + "%" AS Progress, genre
FROM "05-Knowledge/Books"
WHERE status = "reading"
SORT date-started DESC
```

[[00-Dashboard/📚 Knowledge Dashboard|→ Full Knowledge Dashboard]]

---

## 🎓 Active Courses

```dataview
TABLE platform, progress + "%" AS Progress, instructor
FROM "05-Knowledge/Courses"
WHERE status = "in-progress"
SORT progress DESC
```

---

## 🌱 Key Focus Areas

*(Areas of knowledge/skill I'm developing)*

1. 
2. 
3. 

---

## 📋 Growth Tasks

```tasks
not done
tags include #learning
sort by priority
sort by due
```

---

## 💡 Insights Collected This Month

*(Capture powerful ideas as you learn them)*

- 
- 
- 

---

## 🧘 Mindset & Wellbeing

| Practice | Frequency | Current Streak |
|----------|-----------|---------------|
| Meditation | Daily | |
| Journaling | Daily | |
| Gratitude | Daily | |
| Weekly Review | Weekly | |

---

## 📝 Notes
