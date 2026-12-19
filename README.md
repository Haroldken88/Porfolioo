# Harold Khein C. Balabat: Portfolio

A responsive personal portfolio built with HTML5, CSS3, JavaScript, and Bootstrap 5.3. No build step and no paid services. Bootstrap, icons, and fonts load from free CDNs, so you need an internet connection when viewing it.

```
portfolio/
├── index.html         page content
├── css/style.css      colors and layout
├── js/script.js       skills, certifications, interactions
├── images/profile.jpg your photo (placeholder for now)
├── images/projects/   project screenshots
└── README.md
```

## 1. Open in VS Code
Extract the ZIP, then in VS Code choose **File > Open Folder** and select the `portfolio` folder.

## 2. Edit your information
- Text (about, education, projects, contact): `index.html`
- Skills and levels: the `skills` list at the top of `js/script.js`
- Certifications: the `certs` list in `js/script.js`. To attach a certificate, save the image in `images/certificates/` and add its path and date to that entry.
- Phone number: the Contact section in `index.html` (search `0955`)
- Colors: the `:root` variables at the top of `css/style.css`

## 3. Replace the profile picture
Save your photo as `images/profile.jpg` (a square photo works best), replacing the placeholder.

## 4. Add your GitHub and LinkedIn links
Search `index.html` for these placeholders and replace them (Ctrl+F):
- `YOUR-GITHUB-USERNAME`
- `YOUR-LINKEDIN-USERNAME`
- `YOUR-FACEBOOK-USERNAME` (or delete the Facebook icon)

Project screenshots: add images to `images/projects/` and update the `<img src>` of each project card.

## 5. Run locally
Double-click `index.html`, or install the **Live Server** extension in VS Code, right-click `index.html`, and choose **Open with Live Server**.

## 6. Create a GitHub repository
1. Sign in at github.com and click **New repository**.
2. Name it `portfolio`, leave it empty (no README), and click **Create repository**.

## 7. Push to GitHub
Install Git, then in the VS Code terminal (**Terminal > New Terminal**):
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/portfolio.git
git push -u origin main
```

## 8. Deploy on Vercel
1. Sign in at vercel.com with your GitHub account.
2. Click **Add New > Project** and import your `portfolio` repository.
3. Leave the framework as **Other**, keep the defaults, and click **Deploy**.
4. Your site goes live at a `.vercel.app` link. Every `git push` updates it automatically.
