# 🎓 Teaching Lesson Plan — Umang’s AI Toybox
_Last updated: 2025-10-06_

## Goal
Students deploy and demo a Netflix‑style AI tools dashboard with weekly intelligence.
They learn frontend + backend + deployment, with ELI5 explanations.

## Timebox (2.5–3 hours)
- 0:00–0:05 Trailer (DemoVideo.mp4)
- 0:05–0:20 Tour of dashboard (rows + settings)
- 0:20–1:00 Labs 1–2 (local run + connect API)
- 1:00–1:10 Break
- 1:10–1:40 Labs 3–4 (cron test + DB persistence)
- 1:40–1:55 Lab 5 (exports + archive)
- 1:55–2:10 Quiz + Review
- 2:10–2:30 Stretch goals / Q&A

## Materials
- Slides: slides/Module_Slides.pdf
- Labs: docs/labs/*
- Quiz: docs/quizzes/*
- Answers: docs/quizzes/AnswerKeys.md
- Workbook: docs/Student_Workbook.md
- Capstone: docs/Capstone_Checklist.md

## Script (what to say)
1) “This looks like Netflix for AI tools — rows, tiles, glowing hover.”
2) “Search, Voice, Shuffle help you find tools fast.”
3) “Weekly magic happens every Monday with emails and exports.”
4) “Let’s run it locally, then we’ll deploy.”
5) “Cron jobs are like alarms that make the site smarter each week.”

## Pitfalls to watch
- ENV vars missing on Render
- API_BASE not set on frontend
- Cron not triggering (timezone/server time)
- SendGrid sender not verified

## Outcomes
- Students have a live site on Netlify + a backend on Render
- They can explain frontend vs backend vs cron vs exports
- They can update the weekly tools feed and see it reflected
