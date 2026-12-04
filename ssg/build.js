import { createElement } from "react";
import { transformSync } from "@babel/core";
import { renderToStaticMarkup } from "react-dom/server";
import {
  readFileSync,
  writeFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  unlinkSync,
} from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path, { dirname } from "node:path";

const __fileName = fileURLToPath(import.meta.url);
const __dirname = dirname(__fileName);

function createDir(dirPath, cleanUpFn) {
  if (!existsSync(dirPath)) {
    mkdirSync(dirPath);
  } else {
    if (cleanUpFn) cleanUpFn();
  }
}
const babelOutputDir = path.join(__dirname, "babel_output");

function babelTranformReactCode() {
  const rawReactCode = readFileSync(path.join(__dirname, "app.js"));
  const babelResult = transformSync(rawReactCode, {
    presets: ["@babel/preset-react"],
  });
  createDir(babelOutputDir);
  writeFileSync(path.join(babelOutputDir, "app.js"), babelResult.code);
}

async function buildStaticHtmlFile() {
  const distPath = path.join(__dirname, "dist");
  const htmlTargetReplacement = "!---ROOT---!";
  const shell = readFileSync(path.join(__dirname, "index.html"), "utf8");
  const mod = await import(
    pathToFileURL(path.join(babelOutputDir, "app.js")).href
  );
  const app = renderToStaticMarkup(createElement(mod.default));
  const html = shell.replace(htmlTargetReplacement, app);
  createDir(distPath, () => {
    const distFiles = readdirSync(distPath);
    for (const file of distFiles) {
      unlinkSync(path.join(distPath, file));
    }
  });
  writeFileSync(path.join(distPath, "index.html"), html);
}

babelTranformReactCode();
buildStaticHtmlFile();
