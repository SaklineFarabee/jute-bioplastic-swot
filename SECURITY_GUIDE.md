# Security Guide for Jute Bioplastic SWOT Analysis Website

## Overview

This document outlines security best practices and configurations for your GitHub repository and deployed website.

---

## 1. Repository Security

### 1.1 Access Control

**Recommended Settings:**

1. **Make Repository Public** (required for free GitHub Pages)
   - Go to **Settings** → **General**
   - Visibility: **Public**
   - This allows GitHub Pages to host your site for free

2. **Manage Collaborators** (if needed)
   - Go to **Settings** → **Collaborators and teams**
   - Add team members with appropriate roles:
     - **Maintain:** Can push, manage settings, but not delete
     - **Triage:** Can manage issues and PRs
     - **Pull requests:** Read-only access

### 1.2 Branch Protection Rules

**Enable Protection on Main Branch:**

1. Go to **Settings** → **Branches**
2. Click **Add rule**
3. Configure:

| Setting | Value |
|---------|-------|
| Branch name pattern | `main` |
| Require pull request reviews | ✓ (1 review minimum) |
| Require status checks to pass | ✓ |
| Require branches to be up to date | ✓ |
| Require code reviews from code owners | ✓ |
| Require approval of the most recent reviewable push | ✓ |
| Restrict who can push to matching branches | ✓ (only admins) |

### 1.3 Require Signed Commits

1. Go to **Settings** → **Branches**
2. Under branch protection rule, enable:
   - ✓ **Require signed commits**

**How to Sign Commits:**

```bash
# Generate GPG key
gpg --gen-key

# Configure Git to use your key
git config --global user.signingkey YOUR_KEY_ID

# Sign commits
git commit -S -m "Your message"

# Sign and push
git push --signed
```

---

## 2. Secrets Management

### 2.1 Environment Variables

**Never commit sensitive data!**

Create `.env.local` (add to `.gitignore`):

```
# .env.local (DO NOT COMMIT)
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/mpwzlnqj
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

### 2.2 GitHub Secrets

For CI/CD workflows, use GitHub Secrets:

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add secrets:
   - `FORMSPREE_ENDPOINT` (if needed in workflows)
   - `GOOGLE_ANALYTICS_ID` (if needed in workflows)

**Usage in Workflows:**

```yaml
env:
  VITE_GOOGLE_ANALYTICS_ID: ${{ secrets.GOOGLE_ANALYTICS_ID }}
```

### 2.3 Formspree Security

**Important:** Your Formspree endpoint is intentionally public (it's how the form works).

However, protect your email:

1. Go to [Formspree Dashboard](https://formspree.io)
2. Enable **Email Notifications** for form submissions
3. Set up **Spam Protection** (CAPTCHA optional)
4. Review submissions regularly

---

## 3. Dependency Security

### 3.1 Enable Dependabot

1. Go to **Settings** → **Security and analysis**
2. Enable:
   - ✓ **Dependabot alerts**
   - ✓ **Dependabot security updates**
   - ✓ **Dependabot version updates**

### 3.2 Configure Dependabot

Create `.github/dependabot.yml`:

```yaml
version: 2
updates:
  # NPM dependencies
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
      day: "monday"
      time: "03:00"
    open-pull-requests-limit: 5
    reviewers:
      - "YOUR-USERNAME"
    allow:
      - dependency-type: "all"
    ignore:
      - dependency-name: "deprecated-package"

  # GitHub Actions
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
```

### 3.3 Regular Audits

```bash
# Check for vulnerabilities
pnpm audit

# Fix vulnerabilities
pnpm audit --fix

# Update all packages
pnpm update
```

---

## 4. Code Security

### 4.1 Code Scanning

1. Go to **Settings** → **Security and analysis**
2. Enable:
   - ✓ **CodeQL analysis**
   - ✓ **Secret scanning**

### 4.2 CODEOWNERS File

Create `.github/CODEOWNERS`:

```
# Default owner for everything
* @YOUR-USERNAME

# Specific file owners
.github/ @YOUR-USERNAME
.env* @YOUR-USERNAME
client/src/components/ContactForm.tsx @YOUR-USERNAME
```

### 4.3 Commit Signing

Require all commits to be signed:

```bash
# Configure Git
git config --global commit.gpgsign true
git config --global user.signingkey YOUR_KEY_ID
```

---

## 5. Website Security

### 5.1 HTTPS/SSL

**Status:** ✓ Automatically provided by GitHub Pages

GitHub Pages automatically serves your site over HTTPS with a free SSL certificate.

### 5.2 Security Headers

Add to `client/public/_headers` (Netlify format) or configure in GitHub Pages:

```
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### 5.3 Content Security Policy

Add to `client/index.html`:

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com; 
               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; 
               font-src 'self' https://fonts.gstatic.com; 
               img-src 'self' data: https:; 
               connect-src 'self' https://formspree.io https://www.google-analytics.com;">
```

### 5.4 robots.txt

Already created in `client/public/robots.txt`. Prevents search engines from indexing sensitive areas.

---

## 6. Data Privacy

### 6.1 Privacy Policy

Create `client/public/privacy-policy.html`:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Privacy Policy</title>
</head>
<body>
    <h1>Privacy Policy</h1>
    
    <h2>Contact Form Data</h2>
    <p>When you submit the contact form, your information is sent to Formspree and then to saklinefarabee@yahoo.com.</p>
    
    <h2>Google Analytics</h2>
    <p>We use Google Analytics to understand how visitors use our site. No personal information is collected.</p>
    
    <h2>Data Retention</h2>
    <p>Form submissions are retained for 30 days in Formspree.</p>
    
    <h2>Contact</h2>
    <p>For privacy concerns, contact: saklinefarabee@yahoo.com</p>
</body>
</html>
```

### 6.2 GDPR Compliance

For EU visitors, add cookie consent banner:

```typescript
// Add to client/src/App.tsx
const [showCookieConsent, setShowCookieConsent] = useState(true);

return (
  <>
    {showCookieConsent && (
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900 text-white p-4">
        <p>We use cookies and analytics to improve your experience.</p>
        <button onClick={() => setShowCookieConsent(false)}>Accept</button>
        <a href="/privacy-policy.html">Learn more</a>
      </div>
    )}
    {/* Rest of app */}
  </>
);
```

---

## 7. Incident Response

### 7.1 If You Suspect a Breach

1. **Immediate Actions:**
   - Check GitHub **Security** tab for alerts
   - Review recent commits in **Insights** → **Network**
   - Check **Actions** tab for suspicious workflow runs

2. **Containment:**
   - Rotate any exposed secrets
   - Force push to remove sensitive commits (if needed)
   - Notify collaborators

3. **Recovery:**
   - Review and merge only safe commits
   - Update all dependencies
   - Redeploy the site

### 7.2 Compromised Credentials

If credentials are exposed:

```bash
# Remove from Git history
git filter-branch --tree-filter 'rm -f .env' HEAD

# Force push (use with caution)
git push origin main --force

# Rotate credentials immediately
```

---

## 8. Monitoring & Logging

### 8.1 GitHub Actions Monitoring

1. Go to **Actions** tab
2. Review workflow runs regularly
3. Check for failed deployments
4. Monitor execution times

### 8.2 Analytics Monitoring

1. Set up Google Analytics alerts for:
   - Unusual traffic spikes
   - High bounce rates
   - Form submission anomalies

2. Review form submissions in Formspree dashboard weekly

### 8.3 Dependency Updates

- Review Dependabot PRs weekly
- Test updates before merging
- Keep `pnpm-lock.yaml` up to date

---

## 9. Backup & Recovery

### 9.1 Local Backups

```bash
# Clone repository regularly
git clone https://github.com/YOUR-USERNAME/jute-bioplastic-swot.git backup-$(date +%Y%m%d)

# Archive important files
tar -czf website-backup-$(date +%Y%m%d).tar.gz jute_bioplastic_swot_website/
```

### 9.2 GitHub Backups

GitHub automatically maintains backups, but you can:

1. Export repository data via GitHub API
2. Keep local copies of all files
3. Document deployment configuration

---

## 10. Compliance Checklist

| Item | Status | Notes |
|------|--------|-------|
| HTTPS/SSL Enabled | ✓ | GitHub Pages provides free SSL |
| Branch Protection | ⚠️ | Configure as per section 1.2 |
| Signed Commits | ⚠️ | Optional but recommended |
| Dependabot Enabled | ⚠️ | Configure as per section 3.1 |
| Code Scanning | ⚠️ | Enable CodeQL analysis |
| Secret Scanning | ⚠️ | Enable in security settings |
| Privacy Policy | ⚠️ | Create and link from footer |
| GDPR Compliance | ⚠️ | Add cookie consent if needed |
| Regular Audits | ⚠️ | Schedule monthly reviews |
| Backup Strategy | ⚠️ | Implement local backups |

---

## 11. Regular Security Tasks

### Monthly

- [ ] Review GitHub security alerts
- [ ] Check Dependabot updates
- [ ] Review form submissions
- [ ] Audit access logs

### Quarterly

- [ ] Full security audit
- [ ] Update dependencies
- [ ] Review and rotate credentials
- [ ] Test backup recovery

### Annually

- [ ] Comprehensive security review
- [ ] Update security policies
- [ ] Review compliance requirements
- [ ] Plan security improvements

---

## 12. Resources

- [GitHub Security Documentation](https://docs.github.com/en/code-security)
- [OWASP Security Guidelines](https://owasp.org/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [Formspree Security](https://formspree.io/security/)

---

## Contact

For security concerns or to report vulnerabilities:

**Email:** saklinefarabee@yahoo.com

**Do not open public issues for security vulnerabilities.**

---

**Last Updated:** January 2024
**Maintained by:** Sakline Fahad Farabee

