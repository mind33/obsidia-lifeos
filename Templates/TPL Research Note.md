---
title: 
topic: 
status: in-progress
type: research
tags: [research]
date-created: <% tp.date.now("YYYY-MM-DD") %>
date-updated: <% tp.date.now("YYYY-MM-DD") %>
area: 
confidence: low
stage: exploration
sources: []
collaborators: []
---

# <% tp.file.title %>

> [!abstract] Research Summary
> **Topic:** `=this.topic` | **Status:** `=this.status`  
> **Confidence:** `=this.confidence` | **Stage:** `=this.stage`

---

## ❓ Research Questions

*(What are you trying to find out?)*

1. 
2. 
3. 

---

## 📌 Current Hypothesis / Thesis

*(What do you currently believe? This will evolve.)*

---

## 🔍 Literature Review

### Source 1
**Title:**  
**Author/Source:**  
**Date:**  
**Key Points:**  
- 
- 
**Relevance:**  

### Source 2
**Title:**  
**Author/Source:**  
**Date:**  
**Key Points:**  
- 
**Relevance:**  

---

## 🧪 Methodology

*(How are you approaching this research?)*

---

## 📊 Data & Evidence

### Supporting Evidence
- 
- 

### Counter-Evidence
- 
- 

### Gaps in Knowledge
- 
- 

---

## 💡 Insights & Analysis

*(Your original thinking and synthesis)*

---

## 🗓️ Research Log

| Date | Activity | Findings |
|------|----------|---------|
| <% tp.date.now("YYYY-MM-DD") %> | Started research | — |

---

## 📝 Raw Notes

*(Messy, unprocessed notes go here)*

---

## 🔗 Sources & References

*(All sources, links, papers)*

1. 
2. 
3. 

---

## 🎯 Next Steps

- [ ] 
- [ ] 
- [ ] 

---

## 🔄 Related

```dataview
TABLE topic, status, confidence
FROM "05-Knowledge/Research"
WHERE topic = this.topic AND file.name != this.file.name
SORT date-updated DESC
```
