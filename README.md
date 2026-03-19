# Tic Tac Toe 🎮

A clean, production-ready Tic Tac Toe web app.  
**Developed by Harshal Chirde**

---

## 📁 Folder Structure

```
tic-tac-toe/
├── index.html      ← Game markup & structure
├── style.css       ← Theming, layout, animations
├── script.js       ← Game logic (modular, commented)
└── README.md       ← This file
```

---

## 🚀 Run Locally

No server required. Simply open the file in any browser:

```bash
# Option 1: Double-click index.html in your file explorer

# Option 2: From terminal (macOS / Linux)
open index.html

# Option 3: From terminal (Windows)
start index.html

# Option 4: Use VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

---

## 🌐 Deploy to GitHub Pages (Recommended)

1. **Create a new repo** on github.com — e.g. `tic-tac-toe`

2. **Push your files:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit — Tic Tac Toe"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/tic-tac-toe.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to your repo → **Settings** → **Pages**
   - Under *Source*, select **Deploy from a branch**
   - Choose `main` branch, `/ (root)` folder
   - Click **Save**

4. **Done!** Your game is live at:
   ```
   https://YOUR_USERNAME.github.io/tic-tac-toe/
   ```
   *(Takes ~60 seconds to go live)*

---

## ⚡ Deploy to Netlify (Drag & Drop)

1. Go to [netlify.com](https://netlify.com) and sign in
2. Drag your `tic-tac-toe/` folder onto the Netlify dashboard
3. Done — your site gets a random URL like `https://random-name.netlify.app`
4. Optional: Go to **Site settings → Change site name** to customize the URL

---

## ⚡ Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. From the project folder:
   ```bash
   vercel
   ```
3. Follow the prompts — done in seconds!

---

## ✨ Features

- ✅ 3×3 Tic Tac Toe (two-player)
- ✅ Turn indicator with player badge
- ✅ Win detection with cell highlighting
- ✅ Draw detection
- ✅ Persistent scoreboard (across restarts)
- ✅ Restart game & reset scores
- ✅ Dark / Light theme toggle (saved to localStorage)
- ✅ Smooth animations (place, win, score bump)
- ✅ Responsive — works on mobile & desktop
- ✅ Zero dependencies, zero console errors

---

*Developed by **Harshal Chirde***
