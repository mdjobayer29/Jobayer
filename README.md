# DIGITAL CAMPUS — Smart Complaint & Feedback Management System

Academic Business Proposal Portfolio Website prepared for **ENG215 – Professional English Communication** (Topic 3: *Introducing a Digital Complaint and Feedback Management System*) at **Presidency University, Bangladesh**.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Motion for React (`motion/react`) + CSS hardware-accelerated keyframes with full `prefers-reduced-motion` support
- **Icons:** Lucide React

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
```

The production-ready static bundle is output to the `dist/` directory.

## Replacing the Author Portrait Photograph

The author portrait path is centralized in `src/data/digitalCampusData.ts`:

```ts
export const AUTHOR_PROFILE_IMAGE =
  '/assets/aistudio/e42ceb57-345a-4498-a923-1e3bacc5e8b4_3552237b.jfif';
```

To replace the photograph, place your new portrait file in `public/assets/` and update `AUTHOR_PROFILE_IMAGE`. Setting it to an empty string (`""`) automatically displays the `"MJ"` initials placeholder.

## Free Deployment (Vercel & Netlify)

### Deploy on Vercel
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/).
3. Keep the default Vite preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy** (no environment variables required).

### Deploy on Netlify
1. Push this repository to your Git provider.
2. Create a new site from Git in [Netlify](https://www.netlify.com/).
3. Configure the build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy site** (no environment variables required).
