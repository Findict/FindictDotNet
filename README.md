# findict.net

The homepage for all my projects, at https://www.findict.net. A Vue app, built with Vite.

## Run it

You need [Node.js](https://nodejs.org). In this folder:

```powershell
npm install
```

```powershell
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

`npm run build` makes a static site in `dist/` that can be hosted anywhere.

## Add a project

Add an entry to `src/data/projects.ts`: its name, a short description and its address. The homepage shows them in that order.

## Publishing

Every push to `main` builds and publishes the site to GitHub Pages (`.github/workflows/pages.yml`). This needs two settings in the repository on GitHub, under Settings > Pages:

- **Source**: GitHub Actions
- **Custom domain**: `www.findict.net`
