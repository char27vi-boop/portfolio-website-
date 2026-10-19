# Charvi Mantri — Editorial Portfolio Website

A production-grade, editorial brutalist-minimal personal portfolio website for **Charvi Mantri**, Computer Science and Engineering undergraduate at IIIT Dharwad, specializing in Document Intelligence, Quantitative Data Pipelines, and 6G Semantic Communications Research.

---

## Visual & Technical Specification

- **Aesthetic**: Brutalist-minimal, high-contrast monochrome editorial grid.
- **Palette**:
  - Background: Warm off-white (`#E8E6E1`)
  - Typography & Accents: Near-black (`#0D0D0D`)
  - Subtle Muted Text: Editorial grey (`#6F6D68`)
- **Typography**: Google Font **Inter Tight** (Weights: 400, 500, 700, 800) with monospace system datum accents.
- **Grid**: Continuous 1px borders, sharp rectangular cells, and accessible interactive overlays.
- **Hero Section**: 3-column composition (23% / 51% / 26%) on desktop, responsive stack below 900px.
- **Stack**: Next.js (App Router), TypeScript (strict), Tailwind CSS v4, Framer Motion, and accessible React primitives.

---

## 1. Prerequisites & Installation

Ensure you have **Node.js 18.17+** (or Node 20+) and **npm 9+** installed:

```bash
# Clone or navigate to the project directory
cd "charvi portfolio"

# Install all dependencies
npm install
```

---

## 2. Running Locally

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

To run a production build and test it locally:

```bash
npm run build
npm run start
```

---

## 3. Centralized Resume Data (`data/resume.ts`)

All personal, academic, project, skill, and contact information is managed in a single source of truth:

```text
data/resume.ts
```

### Editing Personal Information
To update name, title, contact details, or summary:
```typescript
export const resumeData: ResumeData = {
  name: "Charvi Mantri",
  initials: "CM",
  role: "Computer Science & Engineering | Applied AI/ML & Systems Researcher",
  shortRole: "Software & AI Engineer",
  location: "Surat, Gujarat, India",
  email: "char27vi@gmail.com",
  phone: "+91 7984967834",
  availability: "Open for SDE & AI/ML Internships & Research Collaborations (2026)",
  // ...
};
```

---

## 4. Managing Projects & Experience Entries

### Adding or Updating a Project
Add a new object to the `projects` array in `data/resume.ts`:
```typescript
{
  id: "05",
  title: "New Project Name",
  subtitle: "Project Track / Milestone",
  shortDescription: "One-sentence overview for carousel preview.",
  description: "Comprehensive technical description of system architecture.",
  category: "Applied Machine Learning",
  year: "2026",
  technologies: ["Python", "PyTorch", "FastAPI"],
  repoUrl: "https://github.com/char27vi-boop/your-repo",
  featured: true,
}
```
*Note*: The Hero preview carousel automatically updates based on the items in the `projects` array.

### Adding an Experience Entry
Add an entry to the `experience` array in `data/resume.ts`:
```typescript
{
  company: "Organization or Hackathon Name",
  role: "Your Role / Responsibility",
  period: "2026",
  location: "City, Country or Remote",
  points: [
    "Key engineering achievement with verifiable details.",
    "Technical workflow or algorithm optimized.",
  ],
}
```

---

## 5. Replacing the Hero SVG / Illustration

The hero centerpiece is an inline, accessible SVG located at:

```text
components/portfolio/HeroFigure.tsx
```

To replace the cyborg bust with a custom illustration, photograph, or 3D canvas:
1. Open [components/portfolio/HeroFigure.tsx](file:///Users/kuldeepsharma/Desktop/charvi%20portfolio/components/portfolio/HeroFigure.tsx).
2. Replace the `<svg viewBox="0 0 400 500">...</svg>` block with your custom vector SVG or an `<Image />` component pointing to `public/images/your-artwork.png`.
3. The floating circular `VIEW WORK` button will automatically adapt to any artwork.

---

## 6. Environment Variables

This portfolio is statically pre-rendered for maximum performance and does not require mandatory environment variables.

If you integrate third-party analytics or contact form services (such as Resend or Formspree):
1. Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_SITE_URL=https://charvimantri.dev
   ```
2. Reference them in `next.config.ts` or route handlers as needed.

---

## 7. Deploying to Vercel

The portfolio is fully optimized for **Vercel** with Next.js App Router:

1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: complete editorial portfolio for Charvi Mantri"
   git push origin main
   ```
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Framework Preset will auto-detect **Next.js**.
5. Leave root directory as `./` and click **"Deploy"**.
6. Your portfolio will be live with automatic HTTPS, edge CDN caching, and continuous deployment.

---

## 8. Troubleshooting & Common Issues

- **Port in use (`EADDRINUSE: 3000`)**:
  Run `npm run dev -- -p 3001` or terminate the running process on port 3000 (`lsof -ti:3000 | xargs kill -9`).
- **Font loading in offline environments**:
  `next/font/google` downloads Google Fonts during build time. If building in an offline Docker or CI environment, ensure internet access is allowed during `next build`.
- **TypeScript strict check**:
  Run `npm run build` or `npx tsc --noEmit` to verify type safety across all components and the `data/resume.ts` schema.
