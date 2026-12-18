# AI Lab

An interactive website for learning AI by doing. Each concept has a hands-on lesson with instant feedback, an explainer with real-world analogies, flashcards, a clickable mind map, a playable architecture diagram and a 20-question quiz. There is also a glossary, a Revise mode and a Progress page.

Concepts so far: AI agents, Hugging Face, Google Colab, Tools and tool calling.

## Run locally

It is a static site with no build step. Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Deploy

Import the repository in Vercel (framework preset: Other, no build command, output directory `.`).

## Add a concept

1. Copy `js/data-agents.js` to `js/data-<id>.js` and fill in the same fields.
2. Add a `<script>` tag for it in `index.html`.
3. Add the id to `ORDER` in `js/app.js`.
