# Architecture

```mermaid
flowchart TD
  UI[Responsive app UI] --> Engine[Learning engine]
  UI --> SVG[Generic SVG and text choices]
  UI --> Spell[Cloze and dictation]
  UI --> Voice[Browser speech synthesis]
  Pack[Validated content pack] --> Engine
  Pack --> UI
  Engine --> Storage[Local storage per content hash]
```

- src/core/learning-engine.mjs: original reusable review, mastery and queue algorithms.
- src/core/pack.mjs: content validation and identity.
- src/learning/spelling.mjs: reusable cloze mask and spelling UI.
- src/interactions/scene.mjs: independent SVG choices.
- src/app.mjs: routing, session flow and backup.
- content/demo/: public sample vocabulary and interaction configuration.

The public distribution deliberately excludes the original private educational corpus, assets, and its Git history. No remote service is required; browser speech voices may be provided by the operating system or its speech service.
