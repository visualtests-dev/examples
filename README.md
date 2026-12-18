# Visualtests examples

Capture your first screenshots with Playwright, Ladle, or a folder of PNGs. Then change one badge
and review it at desktop and mobile widths.

| Baseline | After changing the badge color |
| --- | --- |
| ![Green Ready for review badge](docs/images/ready-before.png) | ![Blue Ready for review badge](docs/images/ready-after.png) |

## Capture and preview

Use the Node and pnpm versions in [`.node-version`](.node-version) and [`package.json`](package.json).
The package manifest and lockfile pin released Visualtests SDK versions.

```sh
pnpm install --frozen-lockfile
```

Pick a row. Install its browser, capture the screenshots, then preview the upload.

| Example | Install the browser | Capture | Preview |
| --- | --- | --- | --- |
| [Playwright test](playwright/plan.spec.mjs) | `pnpm exec playwright install chromium` | `pnpm run capture:playwright` | `pnpm run plan:playwright` |
| [Ladle stories](ladle/src/status-badge.stories.jsx) | `pnpm exec visualtests-capture install` | `pnpm run capture:ladle` | `pnpm run plan:ladle` |
| [Existing PNGs](existing-pngs/capture.mjs) | `pnpm exec playwright install chromium` | `pnpm run capture:png` | `pnpm run plan:png` |

Captures go into `artifacts/`. The preview validates the files and prints the suite and screenshot
names without contacting Visualtests. Expect two Playwright captures (`pricing/team-plan` and
`pricing/contact-link`), four Ladle captures (two stories at two widths), or one existing PNG
(`team-plan`).

## Review your first change

1. Fork this repo and add your fork to the [Visualtests GitHub App installation](https://github.com/apps/visualtests-dev/installations/new).
   Confirm the fork appears in [Visualtests](https://app.visualtests.dev).
2. Enable Actions on the fork and set its repository Actions variable `VISUALTESTS_UPLOADS_ENABLED`
   to `true`. Run **Visual examples** on its default branch, then confirm Visualtests shows a
   baseline for each suite.
3. On a new branch in that same fork, open [the badge stories](ladle/src/status-badge.stories.jsx)
   and change the **Ready for review** badge color from `#c8edcf` to `#83b5f4`. Open a pull request
   against your fork's default branch.
4. Open the Ladle review link from the GitHub check or the workflow output. Expect two changed
   **Ready for review** captures (desktop and mobile) and two unchanged **Waiting for screenshots**
   captures. The Playwright and existing PNG suites should stay unchanged.

The [workflow](.github/workflows/visual.yml) uploads with GitHub OIDC. It still captures and
previews screenshots when uploads are disabled or a pull request comes from another fork.
For a local upload, set `VISUALTESTS_TOKEN` to your repository upload key and run
`pnpm run upload:playwright`, `pnpm run upload:ladle`, or `pnpm run upload:png` after capture.
See the [Visualtests quick start](https://visualtests.dev/docs/) for help with setup.

## Use your own stories or Cypress tests

- Copy the [Ladle workflow](https://github.com/visualtests-dev/action/blob/main/examples/ladle.yml)
  or [Storybook workflow](https://github.com/visualtests-dev/action/blob/main/examples/storybook.yml)
  to capture and upload a story build from your repository.
- Follow the [Cypress example](https://github.com/visualtests-dev/sdk/tree/main/examples/cypress)
  to add named screenshots to your existing tests.

## Recipes

- [Rerun one Playwright screenshot against the full baseline](recipes/subset-playwright.md)
- [Mask a changing timestamp in a Ladle story](recipes/ladle-mask.md)
