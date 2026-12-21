# William DuBois — Neural Portfolio

A responsive portfolio built with JavaScript, Three.js, and Vite. The network visualizes work as two procedural, brain-shaped particle hemispheres; project nodes open accessible project details.

## Run locally
1. Install Node.js.
2. Run `npm install`.
3. Run `npm run dev` and open the URL printed by Vite.
4. Run `npm run build` for static hosting (output: `dist/`).

## Source guide
- `src/data.js`: project content, node positions, colors and links.
- `src/main.js`: interface events, Three.js scene, procedural graph, camera controls, projection, and animation.
- `src/style.css`: page layout, responsive design and UI styles.
- `index.html`: semantic page structure.

The neural map is a visual metaphor, not a trained neural network. The accessible project grid also works on devices that cannot render WebGL. Review project descriptions and update any links before submitting.

## Activity 08: Personal Portfolio Website
This version adds explicit project roles, conceptual system designs, a resume
summary with education and internship experience, and a contact area.
Only include approved public professional contact information.
Edit `src/data.js` to supply your LinkedIn URL, professional email and real
project screenshots/demo links. Keep course project solution code private unless
your instructor specifically permits disclosure. Add project evidence before
submission (particularly screenshots/demos for course projects).

## Publish using GitHub Pages
1. Create a public repository for this portfolio. Do not include unrelated course solution code, private credentials, or personal information.
2. Push this entire source folder (excluding node_modules) to the main branch.
3. In the repository settings, choose Pages and set Source to GitHub Actions.
4. Run the Build and deploy portfolio workflow from the Actions tab, or push a commit to main.
5. Open the deployed Pages URL in a signed-out browser to confirm it works. Check every project, contact, and external link before submitting.

## Keep source files readable

Install the Prettier extension for VS Code. Press Alt+Shift+F to format the
current document, or run this command from the project root:

```sh
npx prettier@3.6.2 --write "src/**/*.{js,css}" index.html vite.config.js
```

The included .prettierrc.json defines the formatting convention.
Do not edit or format the generated dist/ folder; it is recreated by npm run build.
