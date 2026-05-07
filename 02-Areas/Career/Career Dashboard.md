---
title: Career
type: area
status: active
current-score: 7
ideal-score: 10
vision: Doing meaningful work I'm excellent at, well-compensated, with autonomy and impact
tags: [area, career]
---

# 💼 Career & Work

[[00-Dashboard/🏠 Home|← Home]]

---

## 🎯 Career Goals

```dataview
TABLE progress + "%" AS Progress, target-date AS Target
FROM "07-Goals"
WHERE area = "Career" AND status = "active"
SORT target-date ASC
```

---

## 🚀 Work Projects

```dataview
TABLE status, progress + "%" AS Progress, target-date AS Due, next-action AS "Next Action"
FROM "03-Projects/Active"
WHERE area = "Career"
SORT priority DESC
```

---

## 📋 Work Tasks

```tasks
not done
tags include #career
sort by priority
sort by due
```

---

## 📚 Skills Development

### Skills I'm Building
| Skill | Level | Resources | Target |
|-------|-------|-----------|--------|
| | Beginner | | |

### Courses In Progress
```dataview
TABLE platform, progress + "%" AS Progress, status
FROM "05-Knowledge/Courses"
WHERE area = "Career"
SORT progress DESC
```

---

## 💼 Professional Network

| Name | Role/Company | How We Know | Last Contact | Notes |
|------|-------------|-------------|-------------|-------|
| | | | | |

---

## 📝 Career Notes & Wins

### Wins Log (Brag Doc)
*(Track all wins — use for performance reviews, job searches)*

| Date | Win | Impact |
|------|-----|--------|
| | | |

---

## 🔗 Career Resources

```dataview
TABLE type, rating AS "⭐"
FROM "04-Resources"
WHERE topic = "Career"
SORT rating DESC
LIMIT 10
```
