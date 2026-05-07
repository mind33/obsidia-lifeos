---
year: <% tp.date.now("YYYY") %>
type: annual-review
word-of-the-year: 
rating: 
tags: [journal, annual-review]
---

# <% tp.date.now("YYYY") %> — Annual Review & <% tp.date.now("YYYY", 365) %> Vision

---

## 🌟 Year in Review

**Word of the Year:** `=this.word-of-the-year`  
**Overall Rating:** `=this.rating` / 10

---

## 📊 By the Numbers

```dataview
TABLE length(rows) AS "Count"
FROM "06-Journal/Daily"
WHERE year(date) = <% tp.date.now("YYYY") %>
GROUP BY "Daily Journals Written"
```

```dataview
TABLE status
FROM "05-Knowledge/Books"
WHERE year(date-finished) = <% tp.date.now("YYYY") %>
GROUP BY status
```

---

## 🏆 Top 10 Wins of the Year

1. 
2. 
3. 
4. 
5. 
6. 
7. 
8. 
9. 
10. 

---

## 💔 Hardest Moments

*(What tested you? What did you overcome?)*

1. 
2. 
3. 

---

## 🧠 Most Important Lessons

1. 
2. 
3. 
4. 
5. 

---

## 📚 Books That Changed Me

```dataview
TABLE author, rating, key-insight
FROM "05-Knowledge/Books"
WHERE year(date-finished) = <% tp.date.now("YYYY") %> AND rating >= 4
SORT rating DESC
```

---

## 🚀 Projects Completed

```dataview
TABLE area, outcome, date-completed
FROM "03-Projects/Completed"
WHERE year(date-completed) = <% tp.date.now("YYYY") %>
SORT date-completed DESC
```

---

## 🎯 Goals Achievement

```dataview
TABLE area, status, progress
FROM "07-Goals/Annual"
WHERE year = <% tp.date.now("YYYY") %>
SORT area ASC
```

---

## 🌡️ Annual Life Wheel

| Area | Jan | Jun | Dec | Trend |
|------|-----|-----|-----|-------|
| Health & Fitness | | | | |
| Finance | | | | |
| Career & Work | | | | |
| Learning | | | | |
| Relationships | | | | |
| Creativity | | | | |
| Mindset | | | | |
| Contribution | | | | |

---

## 🔮 <% tp.date.now("YYYY", 365) %> — Vision & Goals

**Word of the Year <% tp.date.now("YYYY", 365) %>:**  

### The Big Picture — Where do I want to be in 3 years?


### One Year from Now — December <% tp.date.now("YYYY", 365) %>
*What does my ideal life look like?*

**Health:**  
**Finance:**  
**Career:**  
**Relationships:**  
**Personal Growth:**  

### <% tp.date.now("YYYY", 365) %> Goals

| Goal | Area | Metric | Deadline |
|------|------|--------|----------|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

### Habits to Build in <% tp.date.now("YYYY", 365) %>
- 
- 
- 

### What to Stop in <% tp.date.now("YYYY", 365) %>
- 
- 

### Theme & Focus Areas


---

## 💌 Letter to My Future Self

*Dear future me in December <% tp.date.now("YYYY", 365) %>...*



---

*← [[<% tp.date.now("YYYY", -365) %>]] Annual Review*
