# Risk notice

An unofficial prototype for looksmaxxing.guide. It replaces one generic "disputed" banner with a notice that depends on two things: how good the evidence is, and how much harm the practice can do.

Demo: https://ksaffcio.github.io/risk-notice/

```sh
node --test test.mjs      # rules
node audit.mjs --live     # compares ten live articles with the rules
node build.mjs            # writes index.html
```

`audit.mjs` stops if a sentence used to justify a rating disappears from the article, so a rating can't outlive its source.

The ratings in `articles.json` come from reading the site's own articles. They have not been medically reviewed. Made with an AI coding agent.
