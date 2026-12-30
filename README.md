# Counter Coach

A negotiation call script and email built from your own numbers. Free, private and offline.

**Use it:** https://thomascherickal.github.io/counter-coach/

![Counter Coach on a desktop screen](./docs/screenshots/desktop.webp)

## What it does

Turns the offer, your band and your results into a call script and an email from fixed templates, with practice cards for the replies. It looks up no salaries and sends nothing unless you use the optional AI assistant with your own OpenRouter key.

## Run it

```bash
npm start
```

## Test it

```bash
npm install
```

```bash
npm test
```

`npm test` checks file length, runs unit and integration tests with 100% coverage, then browser tests on desktop, phone and tablet sizes. `npm run mutate` plants faults in the rules and checks a test fails for each.

## Privacy

Everything stays in your browser. No accounts, analytics, cookies or AI, and no network requests except for the app's own files.

## Licence

MIT, copyright Thomas Cherickal. General guidance, not legal or financial advice.

The heading fonts in `styles/fonts/` are bundled with the app and keep their own open licences, listed in `styles/fonts/OFL.txt`.
