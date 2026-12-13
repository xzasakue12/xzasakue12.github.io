# Replace Images & Screenshots Easily

Drop your real profile photo and mobile app screenshots here, then update the filename in `src/data/portfolio.ts` if you use `.png`, `.jpg`, or `.webp`.

## Expected Paths (Defaults)
- **Profile Photo:** `public/images/avatar.svg` → replace with `public/images/avatar.jpg` (or `.webp` / `.png`) and update `PROFILE.avatar` in `src/data/portfolio.ts`.
- **Project Covers & Galleries:**
  - `public/images/projects/tourist-police.svg` (Thailand Tourist Police)
  - `public/images/projects/salaya-market.svg` (Salaya Market)
  - `public/images/projects/jetts-th.svg` (Jetts TH)
  - `public/images/projects/pawpaths.svg` (PawPaths)

> Tip: You can also add multiple screenshots per project into `gallery: [...]` inside `src/data/portfolio.ts` — the Portfolio Case Study modal automatically displays a multi-image gallery switcher!

## Resume PDF
- Put your resume PDF at `public/cv/Natthasit_Chaisaeng_Resume.pdf` so the **Download CV** button in the Resume tab downloads your actual PDF immediately.
