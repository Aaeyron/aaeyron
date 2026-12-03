# Hi, I'm Aaron

Aaron Seth Nagtalon. Aspiring Software and AI/ML Engineer from Davao City, Philippines.

I'm a fourth-year Information Technology student at Holy Cross of Davao College. I build web apps, mobile apps, backends and databases, and lately I've been bringing AI into them: LLMs, computer vision and on-device models. I learn best by building, through self-study and by learning from people who know more than I do.

I'm open to internships, mentorship, and collaborations.

Portfolio: https://aaeyron.vercel.app


## Experience

**AI/ML Engineer Intern, Apno AI** (since October 2026)

Apno AI is a Government of India registered MSME enterprise. During the internship I built AI Career Copilot, a web app that compares a resume against a job description. It returns an ATS-style match score, matched and missing keywords, strengths, rewrite suggestions, and projects that would close skill gaps. The starter was a single HTML file with the API key exposed in the browser. I moved the Gemini calls behind a serverless backend, reworked the prompts, and added automated tests: 26 API checks and 77 UI checks.

- Live: https://ai-career-copilot-aaeyron.vercel.app
- Code: https://github.com/Aaeyron/AI-Career-Copilot


## Projects

**TactileLens** (capstone project, completed)

An Android app that helps Braille teachers turn printed lessons into Braille. The teacher takes a photo of a worksheet. The app reads the English text and the general-algebra math, then returns Unified English Braille (UEB) for the words and the Nemeth Code for the math. It works online with a large vision-language model, or fully offline with five fine-tuned models on the phone. In offline tests on held-back camera photos, about 94% of formulas were read correctly and none were wrong. The app never guesses: anything it isn't sure of is held for the teacher to check.

Built with Flutter, Kotlin, Python, FastAPI, Node.js, PostgreSQL, Supabase, ONNX Runtime, PaddleOCR, Liblouis and Docker.

- Live site: https://tactile-lens-website.vercel.app
- Code: https://github.com/Aaeyron/TactileLens

**PlanTrace** (hackathon, Overall Champion)

An AI-assisted checker that helps local government units find inconsistencies and potential project conflicts across their development plans. Our team of three won Overall Champion at the Davao Student Startup Summit 4: Hackathon Edition, organized by DICE. I was a co-developer and handled documentation, the pitch, and research and architecture. On the code side, I built the LLM layer (Gemini with an OpenRouter fallback and caching), PDF upload and extraction, and the review table that highlights each project in the source text.

- Live site: https://plan-trace-gov.vercel.app
- Code: https://github.com/Hanseooo/PlanTrace


## Certificates

- Overall Champion, Davao Student Startup Summit 4: Hackathon Edition (DICE, November 2026)
- CS50's Introduction to Programming with Python (Harvard University, October 2026)
- CS50's Introduction to Artificial Intelligence with Python (Harvard University, October 2026)
- CodeChum Certificate (CodeChum Academy, May 2025)


## Stack

- Languages: Python, TypeScript, JavaScript, Dart, Kotlin, C++, PHP, HTML, CSS
- Frontend and mobile: React, Next.js, Tailwind CSS, Flutter
- Backend: Django, FastAPI, Node.js, Vercel Serverless, REST APIs
- Databases: PostgreSQL, MySQL, Supabase, PL/pgSQL
- AI and machine learning: Gemini API, LangChain, OpenRouter, prompt engineering, TensorFlow, scikit-learn, Hugging Face Transformers, NLTK
- Data and documents: Pandas, PyMuPDF, pdf.js, Tesseract.js
- Tools: Git, GitHub, pytest, Postman, Vercel, CMake, Figma, Canva


## Community

I attend tech events and meetups around Davao: Build With AI Davao (GDG Davao), AWS Community Day (AWS User Group Davao), DurianPy (Davao Python User Group), and Cyber Hygiene Training at Holy Cross of Davao College.


## About this repository

This repository holds the source code of my portfolio site at https://aaeyron.vercel.app. It's built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4, and deployed on Vercel. Most of the site's content (profile, projects, certificates, stack and experience) lives in one file, `lib/content.ts`.

To run it locally:

```
npm install
npm run dev
```

Then open http://localhost:3000.


## Contact

- Email: aaronseth041@gmail.com
- LinkedIn: https://www.linkedin.com/in/aaron-seth-nagtalon-289769437/
- GitHub: https://github.com/Aaeyron
