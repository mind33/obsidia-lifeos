---
week: <% tp.date.now("YYYY-[W]WW") %>
date-start: <% tp.date.now("YYYY-MM-DD", 0, "isoWeekday", 1) %>
date-end: <% tp.date.now("YYYY-MM-DD", 0, "isoWeekday", 7) %>
type: weekly-review
rating: 
theme: 
tags: [journal, weekly-review]
---

# Week <% tp.date.now("WW") %> — <% tp.date.now("YYYY") %>
*<% tp.date.now("MMM D", 0, "isoWeekday", 1) %> – <% tp.date.now("MMM D", 0, "isoWeekday", 7) %>*

---

## 📊 Week at a Glance

**Theme for the week:** `=this.theme`  
**Overall Rating:** `=this.rating` / 10

### ✅ Tasks Completed This Week
```tasks
done
done after <% tp.date.now("YYYY-MM-DD", -7) %>
done before <% tp.date.now("YYYY-MM-DD", 1) %>
```

### 📋 Incomplete Tasks (Carry Forward)
```tasks
not done
scheduled before <% tp.date.now("YYYY-MM-DD", 1) %>
```

---

## 🏆 Wins & Accomplishments

*(What went well? Celebrate your progress.)*

1. 
2. 
3. 

---

## 😤 Challenges & Obstacles

*(What was hard? What slowed you down?)*

1. 
2. 

---

## 🧠 Key Learnings

*(What did you learn this week — from work, life, reading, conversations?)*

- 
- 
- 

---

## 📚 Books / Courses Progress

```dataview
TABLE progress, pages-read, last-updated
FROM "05-Knowledge/Books"
WHERE status = "reading"
SORT last-updated DESC
```

---

## 🚀 Projects Progress

```dataview
TABLE status, progress, next-action
FROM "03-Projects/Active"
WHERE status != "Completed"
SORT priority DESC
```

---

## 🎯 Goals Check-In

```dataview
TABLE area, progress, target-date
FROM "07-Goals"
WHERE status = "active"
SORT area ASC
```

---

## 📈 Area of Life Check-In

Rate each area 1–10 this week:

| Area | Score | Notes |
|------|-------|-------|
| 🏥 Health & Fitness | / 10 | |
| 💰 Finance & Career | / 10 | |
| 🧠 Learning & Growth | / 10 | |
| 💞 Relationships | / 10 | |
| 🎨 Creativity & Fun | / 10 | |
| 🧘 Mindset & Wellbeing | / 10 | |

---

## 🔮 Next Week Preview

**Theme for next week:** 

### Top 3 Priorities
1. 
2. 
3. 

### Key Events & Deadlines


---

## 📝 Miscellaneous Notes


---

*← [[<% tp.date.now("YYYY-[W]WW", -7) %>]] | [[<% tp.date.now("YYYY-[W]WW", 7) %>]] →*
