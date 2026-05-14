# Supervisor Feedback Analyzer

AI-assisted transcript analysis tool for evaluating supervisor feedback using a locally running LLM via Ollama.

## Overview

This project analyzes supervisor interview transcripts and generates structured performance insights for evaluation.

The system helps identify:

- Performance score
- Key strengths
- Weaknesses / risks
- Supporting evidence
- Evaluation gaps
- Follow-up questions

This project uses a local LLM (Phi-3 Mini via Ollama) instead of cloud APIs.

---

## Tech Stack

- Next.js
- React
- Tailwind CSS
- Ollama
- Phi-3 Mini

---

## Architecture

User enters transcript:

```text
Frontend (Next.js UI)
   ↓
POST /api/analyze
   ↓
Next.js backend API route
   ↓
Ollama local inference server
   ↓
Phi-3 Mini model
   ↓
Structured JSON response
   ↓
Frontend result cards
```

---

## Features

- Paste supervisor transcript
- AI-assisted performance evaluation
- Structured JSON analysis
- Evidence extraction
- Weakness detection
- Gap identification
- Follow-up question generation
- Local inference (privacy-friendly)

---

## Prompt Engineering Strategy

To reduce hallucinations:

- Only transcript facts allowed
- No invented information
- Strict JSON-only response
- Fixed schema enforcement
- Plain string arrays only
- Deterministic generation (`temperature = 0`)

Prompt explicitly forces:

- strengths
- weaknesses
- evidence
- gaps
- follow-up questions

---

## AI Hallucination Controls

Steps used:

1. Strict schema enforcement
2. JSON response mode
3. Temperature reduced to zero
4. Explicit “do not invent facts”
5. Evidence grounded in transcript content
6. Missing data redirected into "gaps"

---

## Tradeoffs

### Chosen Model

Phi-3 Mini

Reason:
- runs locally
- lighter than larger LLMs
- suitable for assignment constraints
- acceptable reasoning quality

### Limitations

- slower inference on weaker hardware
- occasional schema inconsistency with smaller models
- evaluation quality depends on transcript clarity

---

## Setup Instructions

### 1. Clone repository

```bash
git clone https://github.com/Yash-270/deepthought-supervisor-analyzer.git
cd deepthought-supervisor-analyzer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Ollama

Download:

https://ollama.com

### 4. Pull model

```bash
ollama pull phi3:mini
```

### 5. Start app

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## Example Workflow

1. Paste supervisor transcript
2. Click Run Analysis
3. Backend sends transcript to Ollama
4. Model evaluates transcript
5. Structured insights displayed in UI

---

## Future Improvements

- rubric-aware scoring
- KPI mapping
- transcript upload support
- retry logic for malformed JSON
- export analysis report
- faster local model optimization

---

## Assignment Deliverables Covered

- Web application
- Local Ollama integration
- Prompt engineering
- Structured output
- GitHub repository
- README documentation
