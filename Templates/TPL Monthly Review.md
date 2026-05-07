---
month: <% tp.date.now("YYYY-MM") %>
month-name: <% tp.date.now("MMMM YYYY") %>
type: monthly-review
rating: 
theme: 
word-of-the-month: 
tags: [journal, monthly-review]
---

# <% tp.date.now("MMMM YYYY") %> — Monthly Review

---

## 🌟 Month Overview

**Theme:** `=this.theme`  
**Word of the Month:** `=this.word-of-the-month`  
**Rating:** `=this.rating` / 10

---

## 📊 Monthly Stats

### Tasks & Productivity
```tasks
done
done after <% tp.date.now("YYYY-MM-01") %>
done before <% tp.date.now("YYYY-MM-DD", 1) %>
```

### Daily Journals This Month
```dataview
TABLE day, mood, energy, file.size AS "Length"
FROM "06-Journal/Daily"
WHERE month = "<% tp.date.now("YYYY-MM") %>"
SORT date ASC
```

---

## 🏆 Top 5 Wins

1. 
2. 
3. 
4. 
5. 

---

## 😤 Top Challenges

1. 
2. 
3. 

---

## 🎯 Goals Progress

### Active Goals
```dataview
TABLE area, progress, target-date, status
FROM "07-Goals"
WHERE status = "active" OR status = "completed-this-month"
SORT area ASC
```

---

## 📚 Knowledge Gained

### Books Read / In Progress
```dataview
TABLE author, status, rating, genre
FROM "05-Knowledge/Books"
WHERE date-started >= "<% tp.date.now("YYYY-MM-01") %>" OR date-finished >= "<% tp.date.now("YYYY-MM-01") %>"
SORT status ASC
```

### Courses & Learning
```dataview
TABLE platform, progress, status
FROM "05-Knowledge/Courses"
WHERE date-started >= "<% tp.date.now("YYYY-MM-01") %>"
SORT status ASC
```

### Key Insights & Learnings
- 
- 
- 
- 

---

## 🚀 Projects Update

```dataview
TABLE status, progress, priority, next-action
FROM "03-Projects"
SORT status ASC, priority DESC
```

---

## 🌡️ Life Balance Wheel

Rate each area 1–10 this month:

| Area | Score | Trend | Key Action Next Month |
|------|-------|-------|----------------------|
| 🏥 Health & Fitness | / 10 | ↑↓→ | |
| 💰 Finance | / 10 | ↑↓→ | |
| 💼 Career & Work | / 10 | ↑↓→ | |
| 🧠 Learning & Growth | / 10 | ↑↓→ | |
| 💞 Relationships | / 10 | ↑↓→ | |
| 🎨 Creativity & Fun | / 10 | ↑↓→ | |
| 🧘 Mindset & Wellbeing | / 10 | ↑↓→ | |
| 🌍 Contribution | / 10 | ↑↓→ | |

---

## 💰 Finance Summary

| Category | Budget | Actual | Variance |
|----------|--------|--------|----------|
| Income | | | |
| Fixed Expenses | | | |
| Variable Expenses | | | |
| Savings | | | |
| Investments | | | |

**Net Worth Change:**  
**Savings Rate:**  

---

## 🔮 Next Month Planning

**Theme for next month:**  
**Word for next month:**  

### Top 3 Goals
1. 
2. 
3. 

### Key Dates & Events


### What to Start / Stop / Continue
- **Start:** 
- **Stop:** 
- **Continue:** 

---

## 💭 Reflection Prompts

**What am I most proud of this month?**


**What would I do differently?**


**What surprised me?**


**What am I grateful for?**


---

*← [[<% tp.date.now("YYYY-MM", -30) %>]] | [[<% tp.date.now("YYYY-MM", 30) %>]] →*
