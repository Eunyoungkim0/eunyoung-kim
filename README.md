# eunyoung-kim.vercel.app

Personal portfolio website — bilingual (EN / KO), built with Next.js and Tailwind CSS.

**Live:** https://eunyoung-kim.vercel.app

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript
- **Deployment**: Vercel

## Features

- Bilingual content (English / Korean) via React Context
- Scroll fade-in animations using IntersectionObserver
- Sections: About, Skills, Education, Experience, Projects, GitHub Activity, Hobbies, Cover Letter, Contact
- Project filter by type (personal / school)
- Video demo modal for projects
- Resume PDF download
- GitHub contribution graph

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/              # Next.js App Router pages and layout
├── components/       # Section components (Hero, About, Projects, ...)
├── contexts/         # LanguageContext for EN/KO switching
├── data/             # content.ts — all bilingual text content
└── hooks/            # useFadeIn — scroll animation hook
public/               # Static assets (images, resume PDF)
```

## Deployment

```bash
vercel --yes --scope eun02k-1898s-projects
```
