# James Chua — Game Developer Portfolio

A responsive, game-inspired portfolio using plain HTML, CSS, and JavaScript. It has no build step or dependencies and is ready to publish with GitHub Pages. The project selector works with a mouse, touch, or keyboard (arrow keys, Home, and End).

## Preview locally

Run a local static server from this folder so the project selector's JavaScript works:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser. VS Code's Live Server extension works too.

## Portfolio media

Gameplay clips are stored in the `assets` folder. Keep video files reasonably compressed so visitors can load the page quickly. GitHub rejects individual files larger than 100 MB, so `assets/tahanan-gameplay.mp4` is excluded from the initial upload and its portfolio panel displays a temporary notice. Compress it below the GitHub limit or host it elsewhere before adding it back.

## Publish with GitHub Pages

1. Create a GitHub repository for the portfolio. A repository named `YOUR-USERNAME.github.io` gives you a root address; any other repository will use a path like `YOUR-USERNAME.github.io/REPOSITORY`.
2. Add `index.html`, `styles.css`, and this README to the repository. Keep `index.html` at the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, then save.
5. After GitHub finishes publishing, use the website URL shown in the Pages settings.

GitHub Pages is a good fit here: it is free for a public repository and serves this static site without a server or framework.
