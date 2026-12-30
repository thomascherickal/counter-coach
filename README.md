# Counter Coach

A negotiation call script and email built from your own numbers. Free, private and offline.

**Use it:** https://thomascherickal.github.io/counter-coach/

![Counter Coach on a desktop screen](./docs/screenshots/desktop.webp)

Counter Coach is a companion to Chapter 8 of [RECRUITED](https://thomascherickal.com/recruited), for the hour before the call. Enter the offer, the band you researched, your walk-away figure and up to three results with numbers. It builds a call script and an email from fixed templates, then lets you rehearse the recruiter's likely replies. It looks up no salaries and never claims you have another offer. General guidance, not legal or financial advice.

## Key features

- A default anchor three quarters of the way up your band, and one plain line on where the offer stands.
- A call script in three tones, with a pause card and your own ladder of fallback requests.
- A large-text call mode that moves by buttons, arrow keys or swipe.
- An email under 180 words that you can edit, copy or open in your email app.
- Twenty-four practice cards, plus a ten-minute set of five.
- A checklist of terms to get in writing before you resign.
- Your walk-away figure never appears in the script, the email or a print.

## Privacy and offline use

Your numbers stay in your browser, in IndexedDB. There is no sign-in, analytics or cookies. Export and import your data as JSON from Your data. After the first visit the service worker lets it run with no connection.

## Themes and sample data

Six themes: Dark, Light, Playful, Professional (the default), Artistic and Techno. The Sample Data tab adds an example offer and practice ratings, and can remove them again.

## Optional AI assistant

Off until you add your own OpenRouter API key, never any subscription. The key stays in this browser, is never exported, and the app talks only to openrouter.ai once you use it.

## Install

Chrome or Edge: choose Install app. Android: browser menu, Install app. iPhone or iPad: Share, then Add to Home Screen.

## Tech stack

Plain JavaScript modules with no build step, IndexedDB storage and a service worker.

## Run and test

```bash
npm start
```

```bash
npm install
npm test
```

`npm test` checks file length, runs unit tests with coverage, then browser tests on desktop, phone and tablet sizes. `npm run mutate` plants faults in the rules and checks a test fails for each.

## Licence

MIT, copyright Thomas Cherickal.

The heading fonts in `styles/fonts/` are bundled with the app and keep their own open licences, listed in `styles/fonts/OFL.txt`.
