# Content packs / 自定义词库

Import via 我的进步 → 导入自定义词库. The app validates vocabulary fields and uses a content hash to isolate progress. Identical packs share progress; edited packs start a separate record namespace.

See [demo pack](../content/demo/pack.json) and [JSON schema](../schemas/vocabulary.schema.json).

```json
{
  "version": 1,
  "id": "my-vocabulary",
  "title": "My vocabulary",
  "themes": [{"id": "daily", "title": "Daily life"}],
  "words": [
    {"w": "book", "zh": "书", "pos": "n.", "ex": "Read a book.", "cn": "读一本书。", "ipa": "/bʊk/", "blocks": ["book"], "theme": "daily", "number": 1, "day": 1}
  ]
}
```

Use unique lowercase word keys, valid theme IDs, and spelling blocks that concatenate to the original word. The demo-specific interaction mappings live in content/demo/interactions.json and the eight selected vector scenes in content/demo/showcase.json; imported vocabulary falls back to generic meaning choices. For practical multiple-choice exercises provide at least three distinct meanings.

All packs are stored locally by the app. Only import files you are entitled to use. The backup is associated with the exact pack identity, not the original private application.
