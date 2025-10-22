Instructions to deploy this React SPA to Vercel

1) Ensure you have a package.json with a build script (Create React App uses "build": "react-scripts build").

2) Build locally to test:

   npm install
   npm run build

   The built files should be in a `build/` folder by default.

3) vercel.json is added for SPA single-file fallback. It rewrites unknown routes to /index.html so client-side routing works.

4) Deploy to Vercel:

   - Install Vercel CLI (optional): npm i -g vercel
   - From project root run: vercel

5) If your project output dir is different (e.g., `dist`), update `vercel.json` `distDir` in the builds config.

Notes:
- If you don't have a package.json, initialize the project (npm init -y) and add scripts:
  {
    "scripts": {
      "start": "react-scripts start",
      "build": "react-scripts build"
    }
  }

- For Create React App the `build` folder is correct and Vercel will serve the static files.
