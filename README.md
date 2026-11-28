# Puneeth J Gowda — Personal Portfolio

Production-ready recruiter portfolio built with **React, Vite, and Tailwind CSS** featuring a single centralized content file, light/dark mode toggle, real brand SVG icons, expandable project architecture flows, contact form, downloadable resume, and an optional RAG-ready portfolio assistant.

## Folder Structure

```text
portfolio/
├── .github/workflows/deploy.yml   # GitHub Actions CI/CD pipeline
├── public/
│   ├── images/                    # Portrait assets (slate, bw, crimson, circle)
│   ├── favicon.svg                # Brand favicon
│   └── resume.pdf                 # Direct downloadable resume PDF
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx       # Section 5: 3-line human bio + portrait
│   │   ├── BlogSection.tsx        # Section 7: Optional write-ups (hidden if empty)
│   │   ├── ContactFooter.tsx      # Sections 8 & 9: Contact form, resume CTA, footer
│   │   ├── EducationSection.tsx   # Section 6: Education & certifications
│   │   ├── ExperienceSection.tsx  # Section 3: Vertical career timeline
│   │   ├── HeroSection.tsx        # Section 1: Hero, role slider, 3 CTAs, portraits
│   │   ├── Navbar.tsx             # Sticky nav, search, active link, theme toggle
│   │   ├── PortfolioAssistant.tsx # Floating "Ask my portfolio" AI widget
│   │   ├── ProjectsSection.tsx    # Section 2: Problem -> Approach -> Result + Arch
│   │   ├── SkillsSection.tsx      # Section 4: 7 grouped skill categories
│   │   └── TechBadge.tsx          # Real SVG brand icons + logo marquee
│   ├── data/
│   │   └── content.ts             # Single source of truth for all portfolio content
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── Dockerfile                     # Static nginx container for GCP Cloud Run (port 8080)
├── firebase.json                  # Firebase Hosting SPA configuration
├── index.html                     # SEO, Open Graph, Twitter Card & analytics tags
└── package.json
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

### 1. Firebase Hosting (with GitHub Actions)
1. Initialize Firebase Hosting in your Firebase Console and copy your `FIREBASE_PROJECT_ID` and service-account JSON (`FIREBASE_SERVICE_ACCOUNT`) into GitHub repository secrets.
2. Push to `main` — `.github/workflows/deploy.yml` runs `npm ci && npm run build` and deploys `dist/`.

### 2. Google Cloud Run
```bash
gcloud run deploy portfolio \
  --source . \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated
```

### 3. Vercel
Import the `portfolio/` directory in Vercel; build command is `npm run build` and output directory is `dist`.

## Personalization Checklist

1. **Swap `/public/resume.pdf`:** Replace `public/resume.pdf` with your preferred exported PDF resume (the built-in 1-page PDF works out of the box).
2. **Connect Contact Form:** Create a Formspree form and paste its endpoint into `SITE_CONFIG.formspreeEndpoint` in `src/data/content.ts` (if left blank, the form opens the visitor's email client pre-filled).
3. **Connect RAG Chatbot Backend (Optional):** Set `SITE_CONFIG.chatbotApiEndpoint` in `src/data/content.ts` to your FastAPI/Gemini `/ask` endpoint returning `{ "answer": "..." }`.
4. **Enable Analytics & Custom Domain OG URL:** Uncomment the Umami/GA snippet in `index.html` and update `og:image` to your full deployed URL.
5. **Add Certification Verify Links / Blog Posts:** Add `verifyUrl` to items in `CERTIFICATIONS_LIST` or entries to `BLOG_POSTS` in `src/data/content.ts`.
