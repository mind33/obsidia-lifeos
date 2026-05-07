---
cssclasses: [dashboard]
tags: [dashboard, habits]
---

# ✅ Habit Tracker

[[00-Dashboard/🏠 Home|← Home]]

> Track daily habits. Mark ✅ for done, ❌ for missed, ⚠️ for partial.

---

## 🎯 My Habits

| Habit | Frequency | Streak | Why |
|-------|-----------|--------|-----|
| 🌅 Morning routine | Daily | | |
| 💧 Drink 2L water | Daily | | |
| 🏃 Exercise | 5x/week | | |
| 📚 Read 30 min | Daily | | |
| 🧘 Meditate | Daily | | |
| 📝 Journal | Daily | | |
| 🌙 Sleep by 11pm | Daily | | |
| 💊 Supplements | Daily | | |
| 🚶 10k steps | Daily | | |
| 📵 No phone after 9pm | Daily | | |

---

## 📅 Monthly Habit Log

> Use ✅ ❌ ⚠️ to track each day

| Habit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | % |
|-------|---|---|---|---|---|---|---|---|---|----|----|----|----|----|----|----|----|----|----|----|----|----|----|----|----|----|----|----|----|----|----|---|
| Morning routine | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | |
| Water | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | |
| Exercise | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | |
| Read | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | |
| Meditate | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | |
| Journal | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | |
| Sleep 11pm | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | | |

---

## 📊 Habit History (Logged via QuickAdd)

```dataview
TABLE date AS Date, file.name AS Habit
FROM "09-Habits"
WHERE type = "habit-log"
SORT date DESC
LIMIT 30
```

---

## 💡 Habit Design Notes

### Habit Stacks
*(Group habits together for automatic triggers)*

**Morning Stack:**
1. Wake up → Make bed
2. Make bed → Drink water
3. Water → Meditate 10min
4. Meditate → Journal 5min
5. Journal → Exercise

**Evening Stack:**
1. Dinner done → No more screens
2. 9pm → Read 30min
3. 10:30pm → Sleep prep

---

## 📝 Notes & Reflections
