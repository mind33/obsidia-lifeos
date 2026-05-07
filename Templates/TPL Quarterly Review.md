---
quarter: <% tp.date.now("[Q]Q YYYY") %>
type: quarterly-review
rating: 
theme: 
tags: [journal, quarterly-review]
---

# <% tp.date.now("[Q]Q YYYY") %> — Quarterly Review

---

## 🌟 Quarter Overview

**Theme:** `=this.theme` | **Rating:** `=this.rating` / 10

---

## 🏆 Top Wins

1. 
2. 
3. 
4. 
5. 

---

## 💔 Challenges

1. 
2. 
3. 

---

## 🎯 Goals Achievement

```dataview
TABLE area, status, progress + "%" AS Progress
FROM "07-Goals/Quarterly"
WHERE quarter = "<% tp.date.now("[Q]Q YYYY") %>"
SORT area ASC
```

---

## 🚀 Projects Completed

```dataview
TABLE area, date-completed
FROM "03-Projects/Completed"
WHERE quarter(date-completed) = <% tp.date.now("Q") %> AND year(date-completed) = <% tp.date.now("YYYY") %>
SORT date-completed DESC
```

---

## 📚 Books Read

```dataview
TABLE author, rating, key-insight
FROM "05-Knowledge/Books"
WHERE status = "completed" AND quarter(date-finished) = <% tp.date.now("Q") %> AND year(date-finished) = <% tp.date.now("YYYY") %>
SORT rating DESC
```

---

## 🔮 Next Quarter Planning

**Theme:** 

### Top 3 Goals
1. 
2. 
3. 

### Focus Areas


---

## 💭 Reflection

**Biggest lesson:**

**What I'd do differently:**

**What to keep doing:**
