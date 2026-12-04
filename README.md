# Labs

This repo is a collection of small labs while I learn how things work under the hood.

## Lab 1: Simple React SSG (`ssg`)

This first lab is a tiny static site generator:

- Reads a React component from `ssg/app.js`
- Transpiles JSX with Babel into `ssg/babel_output/app.js`
- Imports that transpiled module in Node
- Renders HTML with `renderToStaticMarkup`
- Injects the result into `ssg/index.html`
- Writes final output to `ssg/dist/index.html`

### Why this lab exists

The goal is to understand the core SSG flow in the smallest possible setup:

1. Transform source code
2. Load the built module
3. Render to static HTML
4. Write the final file

### Run it

```bash
cd ssg
npm install
node build.js
```

Then open `ssg/dist/index.html`.
