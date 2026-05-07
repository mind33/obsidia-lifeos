---
cssclasses: [dashboard]
tags: [dashboard]
---

# 📚 Knowledge Dashboard

[[00-Dashboard/🏠 Home|← Home]]

---

## 📖 Reading List

### Currently Reading
```dataview
TABLE author AS Author, genre AS Genre, pages-read + "/" + pages AS Pages, date-started AS Started
FROM "05-Knowledge/Books"
WHERE status = "reading"
SORT date-started DESC
```

### Up Next
```dataview
TABLE author AS Author, genre AS Genre, recommended-by AS "Recommended By"
FROM "05-Knowledge/Books"
WHERE status = "to-read"
SORT date-created DESC
LIMIT 8
```

### ✅ Read This Year
```dataview
TABLE author AS Author, rating AS "⭐", genre AS Genre, key-insight AS "Key Insight"
FROM "05-Knowledge/Books"
WHERE status = "completed" AND year(date-finished) = date(today).year
SORT rating DESC
```

---

## 🔬 Research Projects

```dataview
TABLE topic AS Topic, stage AS Stage, confidence AS Confidence, date-updated AS "Updated"
FROM "05-Knowledge/Research"
WHERE status = "in-progress"
SORT date-updated DESC
```

---

## 🎓 Courses

```dataview
TABLE platform AS Platform, progress + "%" AS Progress, status AS Status
FROM "05-Knowledge/Courses"
WHERE status != "completed"
SORT progress DESC
```

---

## 🌱 Evergreen Notes

```dataview
TABLE status AS "Growth Stage", tags AS Tags, date-updated AS "Updated"
FROM "05-Knowledge/Concepts"
SORT date-updated DESC
LIMIT 15
```

---

## 🔗 Resources Library

### Unread
```dataview
TABLE type AS Type, author AS Author, topic AS Topic
FROM "04-Resources"
WHERE status = "unread"
SORT date-saved DESC
LIMIT 10
```

### ⭐ Top Rated
```dataview
TABLE type AS Type, author AS Author, rating AS "⭐"
FROM "04-Resources"
WHERE rating >= 4
SORT rating DESC
LIMIT 10
```

---

## 📊 Knowledge Stats

```dataview
TABLE WITHOUT ID length(rows) AS Count
FROM "05-Knowledge/Books"
WHERE status = "completed"
GROUP BY "Books Read Total"
```

```dataview
TABLE WITHOUT ID status AS Status, length(rows) AS Count
FROM "05-Knowledge/Books"
GROUP BY status
SORT length(rows) DESC
```
