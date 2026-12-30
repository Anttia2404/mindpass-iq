# MindPass IQ — Cognitive & Aptitude Interview Prep Engine

**MindPass IQ** is an offline-first interactive aptitude & cognitive assessment workbench modeled after enterprise screening tests (**SHL Verify G+**, **P&G / Aon Peak Performance**, **Big 4 Graduate Assessments**, and **Shopee / Grab / VNG Tech MT**).

Built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and procedural question/game engines — zero backend required, instant persistence via `localStorage`, and full Light/Dark Neo-Brutalist UI.

## Key Engineering Highlights
- **Procedural Assessment Generators**: Dynamic SVG **Inductive Matrix Reasoning** (`inductiveGenerator.ts` + `MatrixVisual.tsx`) and **Number Series** (`numberSeriesGenerator.ts`) engines generating fresh problems across difficulty tiers.
- **5 Core Aptitude Tracks**: Inductive Reasoning, Numerical Reasoning (with SVG charts & built-in calculator modal), Deductive Logic, Verbal T/F/Cannot Say, and Number Series.
- **3 P&G / Aon Cognitive Mini-Games**: Real-time interactive **Digit Challenge**, **Grid Challenge**, and **Switch Challenge** engines (`digitGameEngine.ts`, `gridGameEngine.ts`, `switchGameEngine.ts`).
- **4 Realistic Timed Mock Exams**: Including **SHL Verify G+** with strict back-navigation lock, **Big 4 Graduate**, **Shopee/Grab Tech MT**, and **Daily 10-Minute Warmup**.
- **Analytics & Adaptive Mastery**: Interactive SVG **Radar Chart**, company readiness percentile scoring (`scoring.ts`), **Mistake Bank** for targeted re-drills, and an **Interview Playbook**.

## Run Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

---
Authored by **Võ Tấn Tài (`Anttia2404`)** · [Portfolio](https://anttia-portfolio.vercel.app) · [GitHub](https://github.com/Anttia2404)
