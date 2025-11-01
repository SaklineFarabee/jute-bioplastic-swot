# GitHub Pages Deployment Guide for Jute Bioplastic SWOT Analysis Website

## Overview

This guide will help you deploy the Jute Bioplastic SWOT Analysis website to GitHub Pages. The website is a static React application built with Vite, making it perfect for GitHub Pages hosting.

---

## Prerequisites

Before you begin, ensure you have:

- A GitHub account (free or paid)
- Git installed on your computer
- Basic familiarity with command line/terminal
- All project files from the Manus platform

---

## Step 1: Create a GitHub Repository

### 1.1 Create a New Repository

1. Go to [GitHub.com](https://github.com)
2. Click the **+** icon in the top right corner
3. Select **New repository**
4. Fill in the repository details:
   - **Repository name:** `jute-bioplastic-swot` (or your preferred name)
   - **Description:** "Comprehensive SWOT analysis of eco-friendly jute bioplastic bags"
   - **Visibility:** Select **Public** (required for GitHub Pages free tier)
   - **Initialize repository:** Leave unchecked (you'll push existing code)

5. Click **Create repository**

### 1.2 Copy the Repository URL

After creation, you'll see a page with your repository URL. It will look like:
```
https://github.com/YOUR-USERNAME/jute-bioplastic-swot.git
```

Copy this URL for the next step.

---

## Step 2: Prepare Your Local Project

### 2.1 Navigate to Project Directory

Open your terminal and navigate to your project folder:

```bash
cd /path/to/jute_bioplastic_swot_website
```

### 2.2 Initialize Git (if not already done)

```bash
git init
```

### 2.3 Add Remote Repository

Replace `YOUR-USERNAME` and repository name with your actual GitHub details:

```bash
git remote add origin https://github.com/YOUR-USERNAME/jute-bioplastic-swot.git
```

### 2.4 Create .gitignore File

Create a `.gitignore` file in the root directory to exclude unnecessary files:

```bash
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
.pnpm-store/
pnpm-lock.yaml
package-lock.json
yarn.lock

# Build outputs
dist/
.vite/
.next/
out/

# Environment variables
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# Temporary files
*.tmp
.cache/
EOF
```

---

## Step 3: Build the Project for Production

### 3.1 Install Dependencies

```bash
pnpm install
```

### 3.2 Build for Production

```bash
pnpm build
```

This creates an optimized `dist/` folder with all your static files ready for deployment.

### 3.3 Verify Build Output

Check that the `dist/` folder was created and contains:
- `index.html`
- `assets/` folder with CSS and JavaScript files
- `slides/` folder with all presentation HTML files

---

## Step 4: Configure GitHub Pages

### 4.1 Create GitHub Actions Workflow

Create a `.github/workflows/deploy.yml` file:

```bash
mkdir -p .github/workflows
cat > .github/workflows/deploy.yml << 'EOF'
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Build project
        run: pnpm build
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
          cname: yourdomain.com  # Optional: only if using custom domain
EOF
```

### 4.2 Update vite.config.ts

Ensure your Vite configuration includes the correct base path for GitHub Pages:

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  base: '/', // Use '/' for GitHub Pages at root
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './client/src'),
    },
  },
})
```

---

## Step 5: Push to GitHub

### 5.1 Stage All Files

```bash
git add .
```

### 5.2 Create Initial Commit

```bash
git commit -m "Initial commit: Jute Bioplastic SWOT Analysis website"
```

### 5.3 Push to GitHub

```bash
git branch -M main
git push -u origin main
```

---

## Step 6: Enable GitHub Pages

### 6.1 Go to Repository Settings

1. Navigate to your GitHub repository
2. Click **Settings** tab (top right)
3. Scroll down to **Pages** section (left sidebar)

### 6.2 Configure GitHub Pages

1. Under "Build and deployment":
   - **Source:** Select **GitHub Actions**
   - This will automatically use the workflow you created

2. Wait for the deployment to complete (check the **Actions** tab)

### 6.3 Access Your Website

Once deployment is complete, your website will be live at:
```
https://YOUR-USERNAME.github.io/jute-bioplastic-swot/
```

---

## Step 7: Security Configuration

### 7.1 Enable Branch Protection Rules

1. Go to **Settings** → **Branches**
2. Click **Add rule** under "Branch protection rules"
3. Configure:
   - **Branch name pattern:** `main`
   - ✓ **Require pull request reviews before merging**
   - ✓ **Require status checks to pass before merging**
   - ✓ **Require branches to be up to date before merging**
   - ✓ **Require code reviews from code owners**

### 7.2 Enable Security Features

1. Go to **Settings** → **Security and analysis**
2. Enable:
   - ✓ **Dependabot alerts**
   - ✓ **Dependabot security updates**
   - ✓ **Secret scanning**

### 7.3 Create CODEOWNERS File

Create `.github/CODEOWNERS`:

```
# All files
* @YOUR-USERNAME

# Sensitive files
.env* @YOUR-USERNAME
.github/ @YOUR-USERNAME
```

---

## Step 8: Add Essential Files

### 8.1 Create robots.txt

Create `client/public/robots.txt`:

```
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /.env*

Sitemap: https://YOUR-USERNAME.github.io/jute-bioplastic-swot/sitemap.xml
```

### 8.2 Create sitemap.xml

Create `client/public/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://YOUR-USERNAME.github.io/jute-bioplastic-swot/</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://YOUR-USERNAME.github.io/jute-bioplastic-swot/slides/title_slide</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

### 8.3 Create README.md

Create `README.md` in root:

```markdown
# Jute Bioplastic SWOT Analysis

A comprehensive, professionally designed website presenting a detailed SWOT analysis of eco-friendly polythene bags made from processed jute fibre.

## Features

- **11 Interactive Slides** covering Strengths, Weaknesses, Opportunities, and Threats
- **Professional Design** with emerald green branding and responsive layout
- **Contact Form** for sample requests and business inquiries
- **Market Insights** with real data and strategic recommendations
- **Mobile Responsive** design for all devices

## Live Demo

Visit the website: [https://YOUR-USERNAME.github.io/jute-bioplastic-swot/](https://YOUR-USERNAME.github.io/jute-bioplastic-swot/)

## Technologies Used

- React 19
- Vite
- Tailwind CSS
- TypeScript
- Formspree (for contact form)

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Project Structure

```
├── client/
│   ├── public/
│   │   ├── slides/          # Presentation slides
│   │   ├── assets/          # Images and media
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   └── src/
│       ├── pages/           # Page components
│       ├── components/      # Reusable components
│       └── App.tsx
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Actions workflow
└── vite.config.ts
```

## Contact Form

The contact form uses **Formspree** (free tier) to handle submissions. Form data is sent to: `saklinefarabee@yahoo.com`

To modify the email recipient, update the Formspree endpoint in `client/src/components/ContactForm.tsx`.

## Analytics

To add Google Analytics or other tracking:

1. Get your tracking ID
2. Add to `client/index.html` in the `<head>` section
3. Or use a React analytics library

## Contributing

Contributions are welcome! Please follow these steps:

1. Create a feature branch (`git checkout -b feature/your-feature`)
2. Commit changes (`git commit -m 'Add your feature'`)
3. Push to branch (`git push origin feature/your-feature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

**Sakline Fahad Farabee**
- Email: saklinefarabee@yahoo.com
- LinkedIn: [Sakline Fahad Farabee](https://www.linkedin.com/in/sakline-fahad-farabee-2025-)

## Support

For questions or issues, please contact: saklinefarabee@yahoo.com

---

Last Updated: January 2024
```

---

## Step 9: Set Up Analytics (Optional but Recommended)

### 9.1 Google Analytics Setup

1. Go to [Google Analytics](https://analytics.google.com)
2. Create a new property for your website
3. Get your Measurement ID (format: `G-XXXXXXXXXX`)
4. Add to `client/index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 9.2 Track Form Submissions

Add this to `client/src/components/ContactForm.tsx` after successful submission:

```typescript
if (window.gtag) {
  window.gtag('event', 'form_submission', {
    'event_category': 'engagement',
    'event_label': 'contact_form'
  });
}
```

---

## Step 10: Custom Domain (Optional)

### 10.1 Add Custom Domain

1. Go to **Settings** → **Pages**
2. Under "Custom domain", enter your domain (e.g., `jute-swot.com`)
3. Click **Save**

### 10.2 Configure DNS

Add a CNAME record to your domain registrar:

```
Name: www
Type: CNAME
Value: YOUR-USERNAME.github.io
```

---

## Troubleshooting

### Build Fails

```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### Pages Not Deploying

1. Check **Actions** tab for workflow errors
2. Ensure branch is set to `main`
3. Verify `.github/workflows/deploy.yml` is correct

### Form Not Working

1. Verify Formspree endpoint in `ContactForm.tsx`
2. Check browser console for errors
3. Test form at: `https://formspree.io/f/mpwzlnqj`

---

## Maintenance

### Regular Updates

```bash
# Update dependencies
pnpm update

# Check for security vulnerabilities
pnpm audit

# Rebuild and test
pnpm build
pnpm preview
```

### Monitoring

- Check GitHub Actions for deployment status
- Monitor Google Analytics for traffic
- Review form submissions in Formspree dashboard

---

## Security Best Practices

1. **Never commit secrets** - Use environment variables
2. **Keep dependencies updated** - Enable Dependabot
3. **Review pull requests** - Use branch protection rules
4. **Monitor logs** - Check Actions tab regularly
5. **Use HTTPS** - GitHub Pages provides free SSL/TLS
6. **Backup data** - Keep local copies of form submissions

---

## Support & Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Formspree Documentation](https://formspree.io/docs/)

---

**Last Updated:** January 2024
**Maintained by:** Sakline Fahad Farabee

