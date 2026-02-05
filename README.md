# AURA Case Study - React Portfolio

A spatial storytelling case study for museum experiences, built with React + Vite.

## 🚀 Deploy to GitHub Pages

### Step 1: Create GitHub Repository
1. Go to [github.com/new](https://github.com/new)
2. Name it `aura-case-study` (or any name you prefer)
3. Make it **Public**
4. Don't initialize with README (we already have files)

### Step 2: Update Configuration
In `vite.config.js`, update the base path:
```js
base: '/YOUR-REPO-NAME/',  // e.g., '/aura-case-study/'
```

In `package.json`, update the homepage:
```json
"homepage": "https://YOUR-USERNAME.github.io/YOUR-REPO-NAME"
```

### Step 3: Push to GitHub
```bash
cd aura-portfolio
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

### Step 4: Deploy
```bash
npm run deploy
```

This will:
1. Build your project
2. Push the `dist` folder to a `gh-pages` branch
3. Your site will be live at `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME`

### Step 5: Enable GitHub Pages
1. Go to your repo → Settings → Pages
2. Under "Source", select **Deploy from a branch**
3. Select `gh-pages` branch, `/ (root)` folder
4. Click Save

Your site will be live in 1-2 minutes!

---

## 🛠️ Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📁 Project Structure

```
aura-portfolio/
├── src/
│   ├── App.jsx      # Main component
│   ├── App.css      # All styles
│   └── main.jsx     # Entry point
├── index.html
├── vite.config.js   # Build config
└── package.json
```

## ✨ Features

- Interactive artwork explorer with layer toggles
- 3D gallery walkthrough (scroll-driven)
- Timeline scrubber with aging simulation
- Platform vision tabs (Spatial, Web, Museum, Home)
- Design process documentation
- Fully responsive

---

**Built with React 19 + Vite 7**
