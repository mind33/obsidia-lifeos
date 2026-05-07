---
title: Health & Fitness
type: area
status: active
current-score: 7
ideal-score: 10
vision: Strong, energetic, and healthy body that supports everything else I do
tags: [area, health]
---

# 🏥 Health & Fitness

[[00-Dashboard/🏠 Home|← Home]] | [[00-Dashboard/🌡️ Life Balance|Life Balance]]

---

## 🎯 Active Goals

```dataview
TABLE progress + "%" AS Progress, target-date AS Target, metric AS Metric, current-value + "→" + target-value AS "Current→Target"
FROM "07-Goals"
WHERE area = "Health" AND status = "active"
SORT target-date ASC
```

---

## 📋 Health Tasks

```tasks
not done
tags include #health
sort by priority
sort by due
```

---

## 🏋️ Fitness Log

| Date | Activity | Duration | Intensity | Notes |
|------|----------|----------|-----------|-------|
| | | | | |

---

## 🍽️ Nutrition Tracking

| Date | Calories | Protein | Carbs | Fat | Water | Notes |
|------|----------|---------|-------|-----|-------|-------|
| | | | | | | |

---

## 😴 Sleep Log

| Date | Bedtime | Wake Up | Hours | Quality | Notes |
|------|---------|---------|-------|---------|-------|
| | | | | | |

---

## 💊 Supplements & Medications

| Item | Dose | Frequency | Purpose |
|------|------|-----------|---------|
| | | | |

---

## 📊 Health Metrics

| Date | Weight | Body Fat % | Resting HR | BP | Notes |
|------|--------|-----------|-----------|-----|-------|
| | | | | | |

---

## 🔗 Health Resources

```dataview
TABLE type AS Type, rating AS "⭐"
FROM "04-Resources"
WHERE topic = "Health"
SORT rating DESC
```

---

## 📝 Notes
