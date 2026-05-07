---
cssclasses: [dashboard]
tags: [dashboard]
---

# ✅ Tasks Dashboard

[[00-Dashboard/🏠 Home|← Home]]

---

## 🔥 Overdue

```tasks
not done
due before today
sort by due
```

---

## 📅 Today

```tasks
not done
due today
sort by priority
```

---

## 📆 Scheduled Today

```tasks
not done
scheduled today
sort by priority
```

---

## 📬 Inbox Tasks (No Date)

```tasks
not done
no due date
no scheduled date
no start date
path includes 01-Inbox
```

---

## 🗓️ This Week

```tasks
not done
due after today
due before in 7 days
sort by due
sort by priority
```

---

## 🏷️ By Priority

### 🔴 High Priority
```tasks
not done
priority is high
sort by due
```

### 🟡 Medium Priority
```tasks
not done
priority is medium
sort by due
limit 10
```

---

## 🏷️ By Area

### 🏥 Health
```tasks
not done
tags include #health
sort by due
```

### 💰 Finance
```tasks
not done
tags include #finance
sort by due
```

### 💼 Career
```tasks
not done
tags include #career
sort by due
```

### 🧠 Learning
```tasks
not done
tags include #learning
sort by due
```

---

## ✅ Completed Today

```tasks
done today
sort by done
```

---

## 📊 Stats

```dataview
TABLE WITHOUT ID
  length(filter(rows, (r) => !r.completed)) AS "Open Tasks",
  length(filter(rows, (r) => r.completed)) AS "Completed"
FROM "08-Tasks"
GROUP BY "Task Stats"
```
