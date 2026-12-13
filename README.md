# Natthasit Chaisaeng — Flutter Developer Portfolio

Dark-mode vCard / Bento-card portfolio website built with **Vite + React + TypeScript**, featuring a **TH / EN bilingual switcher**, interactive project case study modals with **Google Play** links, and automatic deployment to **GitHub Pages**.

## 1. Run Locally

```bash
npm install
npm run dev
```

## 2. Customize Your Assets & Links

1. **Profile Photo & Phone Screenshots (`public/images/`)**
   - Drop your real photo into `public/images/avatar.jpg` (or `.webp` / `.png`) and update `PROFILE.avatar` in `src/data/portfolio.ts`.
   - Drop your real app screenshots from your phone into `public/images/projects/` (e.g. `tourist-police.png`, `salaya-market.png`, `jetts-th.png`, `pawpaths.png`) and update `coverImage` and `gallery` inside `src/data/portfolio.ts`.
   - You can add multiple screenshots per project in `gallery` — the Case Study modal automatically renders a thumbnail switcher!
2. **Exact Google Play, GitHub & LinkedIn Links**
   - Edit `PROFILE.socials` and each project's `googlePlayUrl` in `src/data/portfolio.ts`.
3. **Resume PDF Download**
   - Copy your resume PDF to `public/cv/Natthasit_Chaisaeng_Resume.pdf`.
4. **Contact Form (Optional Direct Email on GitHub Pages)**
   - Works immediately via `mailto:` fallback, or paste a free [Web3Forms](https://web3forms.com/) access key into `PROFILE.web3formsAccessKey` in `src/data/portfolio.ts` for direct form submissions.

## 3. Deploy Free on GitHub Pages

1. Create a new public repository on GitHub named **`xzasakue12.github.io`** (for the clean root URL `https://xzasakue12.github.io`, or any repo name such as `portfolio`).
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial Flutter developer portfolio"
   git branch -M main
   git remote add origin https://github.com/xzasakue12/xzasakue12.github.io.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Every push to `main` automatically builds and publishes your live portfolio!
