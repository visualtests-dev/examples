# Visualtests examples

Run a visual review in GitHub Actions with Playwright, Ladle, Storybook, or a folder of PNGs.
Try a badge change at desktop and mobile widths, or capture the same pricing page across browsers.

| Baseline | After changing the badge color |
| --- | --- |
| ![Green Ready for review badge](docs/images/ready-before.png) | ![Blue Ready for review badge](docs/images/ready-after.png) |

## Review your first change

1. Fork this repo and enable Actions on your fork. Sign in to [Visualtests](https://app.visualtests.dev)
   and [install the GitHub App](https://github.com/apps/visualtests-dev/installations/new) on your fork.
   Check that the fork appears in Visualtests.
2. Commit a README edit to your fork’s default branch. In **Actions**, open
   [Ladle visual review](.github/workflows/ladle.yml) or
   [Storybook visual review](.github/workflows/storybook.yml) and wait for an accepted build.
   That build becomes the suite’s baseline.
3. On a new branch in the same fork, open [the shared badge](fixtures/StatusBadge.jsx) and change
   `readyColor` from `#c8edcf` to `#83b5f4`. Open a pull request against your fork’s default branch.
4. Open the Visualtests link in the GitHub check or workflow summary. You should see two changed
   **Ready for review** screenshots and two unchanged **Waiting for screenshots** screenshots.

Use the [Playwright workflow](.github/workflows/playwright.yml) or
[existing PNG workflow](.github/workflows/existing-pngs.yml) to try those capture paths.
Each workflow captures and uploads with GitHub OIDC on pushes to `main` and same-repository
pull requests targeting `main`.

## Capture screenshots across browsers and operating systems

1. Fork this repo and enable Actions on your fork. Sign in to [Visualtests](https://app.visualtests.dev)
   and [install the GitHub App](https://github.com/apps/visualtests-dev/installations/new) on your fork.
2. Push a commit to your fork’s default branch if you haven’t already. Each workflow captures the
   same [pricing page](fixtures/plan.html) and uploads using GitHub OIDC.
3. Follow the Visualtests link in the run summary. Wait for an accepted build on the default
   branch before reviewing changes. Then change the price in `fixtures/plan.html` and open a pull
   request from a branch in your fork. Each browser and OS pair uses its own suite and baseline.

| Browser | Linux | macOS | Windows |
| --- | --- | --- | --- |
| Google Chrome | [Ubuntu 24.04](.github/workflows/screenshots-chrome-linux.yml) | [macOS 15](.github/workflows/screenshots-chrome-macos.yml) | [Windows 2025](.github/workflows/screenshots-chrome-windows.yml) |
| Microsoft Edge | [Ubuntu 24.04](.github/workflows/screenshots-edge-linux.yml) | [macOS 15](.github/workflows/screenshots-edge-macos.yml) | [Windows 2025](.github/workflows/screenshots-edge-windows.yml) |
| Playwright Firefox | [Ubuntu 24.04](.github/workflows/screenshots-firefox-linux.yml) | [macOS 15](.github/workflows/screenshots-firefox-macos.yml) | [Windows 2025](.github/workflows/screenshots-firefox-windows.yml) |
| Native Safari | — | [macOS 15](.github/workflows/screenshots-safari-macos.yml) | — |

### Adapt a workflow to your app

Copy the workflow for a browser and OS you support. Use your project's runtime, package manager,
and dependency install. Add your app's build step after dependency installation and before browser
capture. Each job uses a fresh runner, so include the environment and services that its tests need.

- **Playwright** runs your matching project. Add the browser to your own Playwright config using
  the [example projects](playwright.browsers.config.mjs). If you use your regular Playwright
  config, remove the example's `--config playwright.browsers.config.mjs` flag and keep
  `--project` set to the project name. Use [Playwright's webServer setting](https://playwright.dev/docs/test-webserver)
  if the tests need a running app. Point the upload at the same output folder as your capture test.
- **Safari** enables WebDriver on the hosted Mac. Start your app, wait until it responds, and adapt
  the [Selenium script](safari/capture.mjs) to open that URL and save a PNG to the upload folder.

Change `main` in both triggers if your default branch has a different name. Keep each browser
and OS pair in its own suite and wait for the first default-branch build before opening a pull request.

## Capture and preview

To try the captures locally, use the Node and pnpm versions in [`.node-version`](.node-version)
and [`package.json`](package.json).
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

Run `pnpm run build:storybook` to build the [Storybook example](storybook/status-badge.stories.jsx).
The workflow uses the Storybook Action to capture both stories at desktop and mobile widths after the build.

To upload from your machine, set `VISUALTESTS_TOKEN` to your repository upload key and
run `pnpm run upload:playwright`, `pnpm run upload:ladle`, or `pnpm run upload:png` after capture.

## Use your own stories or Cypress tests

- Copy the [Ladle workflow](https://github.com/visualtests-dev/action/blob/main/examples/ladle.yml)
  or [Storybook workflow](https://github.com/visualtests-dev/action/blob/main/examples/storybook.yml)
  to capture and upload a story build from your repository.
- Follow the [Cypress example](https://github.com/visualtests-dev/sdk/tree/main/examples/cypress)
  to add named screenshots to your existing tests.

## Recipes

- [Rerun one Playwright screenshot against the full baseline](recipes/subset-playwright.md)
- [Mask a changing timestamp in a Ladle story](recipes/ladle-mask.md)
