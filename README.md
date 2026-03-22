# Personal Website (GitHub Pages)

This is a simple, fast personal website that you can host on GitHub Pages (no build step).

## Customize

Edit:
- `index.html` (name, bio, links, projects)
- `assets/Ram_Narayan_Shrestha_CV.pdf` (replace with your CV file, or update the link in `index.html`)

Tip: keep all links relative (as they are now) and it will work both as a user site and a project site.

## Preview locally

From the `personal-website` folder:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish on GitHub Pages

### Option A: User site (recommended)

1. Create a repo named exactly: `YOUR_GITHUB_USERNAME.github.io`
2. Upload the contents of this folder to the repo root (so `index.html` is at the top level).
3. In GitHub: **Settings → Pages**
   - Source: **Deploy from a branch**
   - Branch: `main` / `(root)`

Your site will be at `https://YOUR_GITHUB_USERNAME.github.io/`.

### Option B: Project site

1. Create any repo (e.g., `personal-website`)
2. Put these files in the repo root (or keep them in `/docs` if you prefer)
3. In GitHub: **Settings → Pages**
   - Source: **Deploy from a branch**
   - Branch: `main` / `(root)` (or `/docs`)

Your site will be at `https://YOUR_GITHUB_USERNAME.github.io/REPO_NAME/`.
