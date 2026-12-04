# GOGEM AI Website

A responsive, static marketing website starter for `gogemai.com`, built with React and Vite.

The brand name **GOGEM AI** is a temporary working label. Update it throughout the project once the final brand is selected.

## Included

- Responsive landing page
- Services and industry sections
- CSS-built AI workflow and integration illustrations
- Contact form that prepares an email using the visitor's email app
- SEO description and Open Graph metadata
- Vite production build configuration

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Git (optional, for version control)

## Run locally on your Mac

1. Download and unzip the project.
2. Open Terminal.
3. Move into the project folder. For example:

   ```bash
   cd ~/Downloads/gogemai-website
   ```

4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Create a production build

```bash
npm run build
```

Vite creates the production website in the `dist/` folder.

Preview the production build locally:

```bash
npm run preview
```

## Publish using GitHub + Vercel

1. Create a new, empty GitHub repository, for example `gogemai-website`.
2. In Terminal, from this project folder:

   ```bash
   git init
   git add .
   git commit -m "Initial GOGEM AI website"
   git branch -M main
   git remote add origin git@github.com:YOUR-GITHUB-USERNAME/gogemai-website.git
   git push -u origin main
   ```

3. Sign in to Vercel and choose **Add New → Project**.
4. Import the GitHub repository.
5. Keep the framework preset as **Vite**. Build command: `npm run build`. Output directory: `dist`.
6. Deploy.

## Connect `gogemai.com` in Namecheap

1. In Vercel, open the project → Settings → Domains.
2. Add `gogemai.com` and `www.gogemai.com`.
3. Vercel will show the DNS records required for your project. Use those exact values.
4. In Namecheap, open Domain List → Manage → Advanced DNS.
5. Add/update the A record for `@` and CNAME record for `www` exactly as Vercel instructs.
6. Remove conflicting parking records only if Vercel tells you they conflict.
7. Do not delete MX, SPF, DKIM or other email-related records if you use email on this domain.
8. Return to Vercel and wait for domain verification and HTTPS certificate provisioning.

DNS values can change, so use the values shown in your own Vercel project rather than copying values from an old tutorial.

## Before going live

- Replace the temporary GOGEM AI identity if needed.
- Confirm that `hello@gogemai.com` exists before publishing it as a contact address.
- Replace provisional service claims with services you can actually deliver.
- Add a privacy policy and terms if you collect personal information.
- The current contact form opens the visitor's email application. It does not store submissions or send them to a database. For a production lead form, connect a form service or backend.
- Add real client work, case studies and testimonials only when you have permission and evidence.

## Main files

- `src/App.jsx` — website content and React components
- `src/styles.css` — visual design and responsive styling
- `index.html` — page title and SEO metadata
- `package.json` — dependencies and commands
