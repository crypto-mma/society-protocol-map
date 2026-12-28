# Society Protocol in 3 Minutes

A beginner's guide to [Society Protocol](https://societyprotocol.io): three interactive screens and six slides for X.

1. **Problem.** Switch between scattered records and one shared record.
2. **Today vs Next.** See what you can use now and what is still on the roadmap.
3. **Energy Demo.** Press three buttons and watch shares move while the total stays at 100%.

This is an independent explainer by a community member. It is not an official Society Protocol page.

## Run it

You need Node.js 22.12 or newer.

```sh
npm install && npm run dev
```

| Command | What it does |
| --- | --- |
| `npm test` | Tests the Energy math and the hygiene rules |
| `npm run build` | Checks types and writes the site to `dist/` |
| `npm run capture` | Opens `dist/` in Chromium, tests each screen at 1440x900 and 390x844, and saves all images to `exports/` |
| `npm run check` | Scans the repository and `dist/` for private data, em dashes, and false claims |

Run `npm run build` before `capture` and `check`. The first capture also needs `npx playwright install chromium`.

`dist/` uses relative paths, so it works from any folder on a static host. Add `?mode=cards` to the address to see the six 1200x1500 slides.

## What is live and what is planned

| Live today (2026) | Planned (2027-2034 roadmap) |
| --- | --- |
| Web3 Outpost on Ethereum | Web4 Synchronized States on their own Layer-1 network |
| Accounts and non-transferable badges | Energy, a tradeable currency with a fixed 100% supply |
| Early communities and SPEC feedback votes | 9 Value Functions, the rule modules for communities |

## Sources

- [Whitepaper](https://societyprotocol.io/whitepaper), [roadmap](https://societyprotocol.io/roadmap), [docs](https://docs.societyprotocol.io), and [handbook specs](https://specs.societyprotocol.io)
- The founder on holding and trading Energy: [forum topic 121, reply 2](https://forum.societyprotocol.io/t/energy-is-not-a-token/121/2) and [topic 109, reply 2](https://forum.societyprotocol.io/t/critique-topic-energy-is-zero-sum-human-worth-is-not/109/2)
- Open problems the project lists about itself: [forum topic 100](https://forum.societyprotocol.io/t/100)

## Scope & Limitations

- The Energy demo is a teaching model. Maya, Sam, Lee, and the amounts they move are made up. The project has not published these numbers.
- The site does not connect to a wallet, read blockchain data, or collect anything about visitors.
- Roadmap dates were checked on 28 December 2026 and may change.
- All pictures are hand-coded SVG. There are no AI-generated images, video, or audio.
