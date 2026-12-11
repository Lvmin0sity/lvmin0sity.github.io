# Lumi · Personal Observatory

A personal site built with Next.js, TypeScript, Tailwind CSS, Lucide, Three.js, and original SVG illustrations. The knowledge constellation uses WebGL with an SVG fallback. Ambient motion respects the visitor’s reduced-motion setting.

## Run locally

Use Node.js 22.13 or later and pnpm 11.25.0. From this directory, run:

```sh
pnpm install --frozen-lockfile
npm run dev
```

Open [localhost:3000](http://localhost:3000). The lockfile pins the dependency tree. With pnpm installed, the same scripts also work as `pnpm dev`, `pnpm build`, and `pnpm lint`.

## Customise

Edit [src/content/site.ts](src/content/site.ts). The components read their personal content from this file.

| Setting | What it controls |
| --- | --- |
| `name`, `location`, `hero`, `about`, and `closing` | The introduction and closing note |
| `title` and `description` | Page and social-sharing metadata |
| `constellation.topics` and `constellation.connections` | Topic descriptions, positions, and cross-discipline links |
| `hardware.groups` and `culture.entries` | Hardware specifications, games, and cultural interests |
| `visibility` | Which sections appear and which navigation links are shown |
| `identity` | Pronouns and the text in the personal identity disclosure |
| `footer` and `socialLinks` | The closing line and optional links supplied by you |

Each constellation topic needs a unique `id` and a `position` as `[x, y, depth]`. The first two values are percentages measured from the upper left. Depth is optional and positive values bring the star closer to the camera. Connection endpoints reference those IDs. After moving or adding a topic, check its label at narrow widths. Hardware groups reference images in `src/assets/setup`. Culture motifs have built-in illustrations.

Set `visibility.identity` to `false` to omit the identity section and the pronouns in the hero from the next export. The text remains in the source configuration until you delete or replace it there. You can keep `socialLinks` empty or add objects with a `label` and a full `url` for each link you want to share.

The colours, typography and overall layout live in [src/app/globals.css](src/app/globals.css). Fonts load from [public/fonts](public/fonts) and their licence files are included there. The theme preference is stored in the visitor’s browser. The runtime has no analytics, external font requests, API keys, or paid API requirements.

## Build and deploy

```sh
npm run lint
npm run build
npm run typecheck
```

Next.js exports the production site to `out/`. To test the export locally, run `python3 -m http.server 8000 --directory out` and open [localhost:8000](http://localhost:8000).

For a static host, configure `pnpm install --frozen-lockfile` as the install command, `npm run build` as the build command, and `out` as the publish directory. For a manual upload, upload the contents of `out/` to the host’s root. Rebuild and publish a fresh export after changing content. Use your host’s access settings to control who can visit the deployed site.

## Publish on GitHub Pages

The included [GitHub Actions workflow](.github/workflows/pages.yml) uses the path supplied by GitHub Pages. It supports both `https://YOUR-USERNAME.github.io/` for a repository named `YOUR-USERNAME.github.io` and `https://YOUR-USERNAME.github.io/REPO-NAME/` for a project repository.

1. Review [src/content/site.ts](src/content/site.ts) before uploading. GitHub Pages on a free personal account uses a public repository. To keep pronouns and gender identity private, set `visibility.identity` to `false` and remove or replace the values in `identity` before committing. Review the rest of the page for anything else you want to keep private.
2. Create an empty GitHub repository without a starter README. Unzip the GitHub Pages source ZIP, open a terminal inside the extracted `lumi-github-pages` directory, and run the commands below. Replace `YOUR-USERNAME` and `REPO-NAME` with your GitHub details.

   ```sh
   git init -b main
   git add .
   git commit -m "Add personal website"
   git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
   git push -u origin main
   ```

3. On GitHub, open **Settings → Pages** in your repository. Under **Build and deployment**, set **Source** to **GitHub Actions**. The workflow is already included in the project. [GitHub's Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
4. Open **Actions → Deploy to GitHub Pages → Run workflow**, select `main`, and run it. If the first push started a run before Pages was enabled, this starts a fresh deployment. When the run succeeds, **Settings → Pages** shows the site URL.

Future pushes to `main` rebuild and deploy automatically. Keep `out/` and `node_modules/` out of Git. The workflow builds and uploads the static output for you.

To reproduce a project-site build locally, run `NEXT_PUBLIC_BASE_PATH=/REPO-NAME npm run build` and serve the generated `out/` directory at `/REPO-NAME/`.
