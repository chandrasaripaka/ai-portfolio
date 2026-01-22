# GitHub Pages Deployment Guide

This guide walks you through deploying your AI Portfolio website to GitHub Pages for free, with automatic updates on every push.

---

## 📋 Prerequisites

- GitHub account (free)
- Git installed on your computer
- The project files (included in this package)

---

## 🚀 Step-by-Step Deployment

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository with the name: **`ai-portfolio`**
3. Choose "Public" (required for free GitHub Pages)
4. Do NOT initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

---

### Step 2: Initialize Git & Push Code

Open your terminal in the project directory and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial AI portfolio commit"

# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/ai-portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/john-doe/ai-portfolio.git
git push -u origin main
```

---

### Step 3: Enable GitHub Pages in Repository Settings

1. Go to your repository on GitHub: `https://github.com/YOUR_USERNAME/ai-portfolio`
2. Click **Settings** (top right)
3. In the left sidebar, click **Pages**
4. Under "Source", select **GitHub Actions** (not Branch)
5. Leave the default settings and save

---

### Step 4: GitHub Actions Workflow (Already Configured)

The repository includes a pre-configured GitHub Actions workflow (`.github/workflows/deploy.yml`) that:

- Automatically builds your site when you push code
- Deploys to GitHub Pages
- Runs on every push to the `main` branch

**The workflow is already in place—no additional setup needed!**

---

## ✅ Verify Deployment

After pushing your code:

1. Go to your repository on GitHub
2. Click the **Actions** tab
3. Wait for the workflow to complete (usually 1-2 minutes)
4. Once complete, your site is live at:

SAVE
```
https://YOUR_USERNAME.github.io/ai-portfolio
```

**Example:** `https://john-doe.github.io/ai-portfolio`

---

## 📝 Making Updates

To update your site:

```bash
# Make changes to files
# Then commit and push:

git add .
git commit -m "Update portfolio content"
git push origin main
```

GitHub Actions will automatically rebuild and redeploy your site within 1-2 minutes.

---

## 🔧 Project Structure

```
ai-portfolio/
├── client/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── pages/           # Page components
│   │   ├── components/      # Reusable UI components
│   │   ├── App.tsx          # Main app component
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles
│   └── index.html           # HTML template
├── server/                  # Server code (not used for static deployment)
├── package.json             # Dependencies
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Actions workflow
└── GITHUB_PAGES_DEPLOYMENT.md  # This file
```

---

## 🎨 Customizing Your Portfolio

### Update Content

Edit `client/src/pages/Home.tsx` to customize:
- Your name and headline
- Experience sections
- Case study details
- Contact information
- Links (email, LinkedIn, GitHub)

### Update Styling

Edit `client/src/index.css` to customize:
- Color scheme
- Typography
- Spacing and layout
- Dark/light theme

### Add New Pages

Create new files in `client/src/pages/` and add routes in `client/src/App.tsx`.

---

## 🌐 Using a Custom Domain (Optional)

To use your own domain (e.g., `yourname.com`):

1. Purchase a domain from a registrar (GoDaddy, Namecheap, etc.)
2. In your GitHub repository:
   - Go to **Settings** → **Pages**
   - Under "Custom domain", enter your domain
   - GitHub will provide DNS configuration instructions
3. Update your domain's DNS records according to GitHub's instructions
4. Wait 24 hours for DNS to propagate

---

## 🔐 Security & Best Practices

- **Keep your repository public** for free GitHub Pages hosting
- **Don't commit sensitive data** (API keys, passwords)
- **Use environment variables** for any configuration (see `.env.example`)
- **Review the workflow** before pushing sensitive changes

---

## 🐛 Troubleshooting

### Site not updating after push?
- Check the **Actions** tab to see if the workflow failed
- Verify the workflow file exists at `.github/workflows/deploy.yml`
- Wait 2-3 minutes for GitHub Actions to complete

### 404 errors on subpages?
- This is normal for GitHub Pages with client-side routing
- The site uses React Router which handles all navigation client-side
- Refresh the page if you navigate directly to a subpage URL

### Styling looks broken?
- Clear your browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Hard refresh the page (Ctrl+F5 or Cmd+Shift+R)
- Check that CSS files are loading in the browser's Network tab

### Build fails in GitHub Actions?
- Check the workflow logs in the **Actions** tab
- Ensure `package.json` has all required dependencies
- Run `npm install` locally to verify dependencies work

---

## 📚 Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

## 🎯 Next Steps

1. **Customize your portfolio** with your actual content
2. **Test locally** by running `npm run dev`
3. **Push to GitHub** and watch it deploy automatically
4. **Share your portfolio** link with recruiters and colleagues

---

## 📞 Support

If you encounter issues:

1. Check the **Actions** tab for workflow errors
2. Review the **Troubleshooting** section above
3. Check GitHub's official documentation
4. Verify all files are in the correct locations

---

**Your portfolio is now ready for the world! 🚀**
