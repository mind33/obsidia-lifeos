---
title: 
type: area
status: active
tags: [area]
date-created: <% tp.date.now("YYYY-MM-DD") %>
vision: 
current-score: 
ideal-score: 10
---

# <% tp.file.title %> — Area of Life

> [!area] Area Overview
> **Current Score:** `=this.current-score` / 10  
> **Vision:** `=this.vision`

---

## 🌟 Vision Statement

*(What does this area look like when it's exactly where I want it?)*

---

## 📌 Core Principles & Standards

*(The non-negotiables — what I commit to maintaining in this area)*

- 
- 
- 

---

## 🎯 Active Goals

```dataview
TABLE status, progress, target-date
FROM "07-Goals"
WHERE area = this.title AND status = "active"
SORT target-date ASC
```

---

## 🚀 Active Projects

```dataview
TABLE status, progress, target-date
FROM "03-Projects/Active"
WHERE area = this.title
SORT priority DESC
```

---

## 📋 Ongoing Tasks

```tasks
not done
tags include #area/<% tp.file.title %>
```

---

## 📊 Progress Over Time

| Month | Score | Notes |
|-------|-------|-------|
| <% tp.date.now("YYYY-MM") %> | | |

---

## 📚 Relevant Knowledge

```dataview
TABLE type, date-created
FROM "05-Knowledge"
WHERE contains(tags, "<% tp.file.title %>")
SORT date-created DESC
LIMIT 10
```

---

## 🔗 Resources

```dataview
TABLE type, status, rating
FROM "04-Resources"
WHERE topic = this.title
SORT rating DESC
LIMIT 10
```

---

## 📝 Notes
