# Visualtests examples

Three small projects capture screenshots and send them to [Visualtests](https://visualtests.dev).
Each uploads to its own suite, so its default-branch build becomes the reference for later runs.

| Example | Capture | Upload |
| --- | --- | --- |
| [Playwright test](playwright/plan.spec.mjs) | `@visualtests/playwright` captures an element in a regular test and writes a PNG and sidecar. | The [Visualtests Action](https://github.com/visualtests-dev/action) uploads the `playwright` suite. |
| [Ladle stories](ladle/src/status-badge.stories.jsx) | `@visualtests/capture` renders two stories at desktop and mobile sizes. | The Action uploads the `ladle` suite. |
| [Existing PNGs](existing-pngs/capture.mjs) | Playwright's browser API generates one ordinary PNG. Point the upload at any directory of PNGs from your own runner. | `@visualtests/cli` uploads the `existing-pngs` suite. |

## Capture and preview locally

Use the Node version in [`.node-version`](.node-version) and the pnpm version in
[`package.json`](package.json). The lockfile pins the SDK preview builds and their dependencies.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm exec visualtests-capture install
```

| Example | Capture | Preview |
| --- | --- | --- |
| Playwright | `pnpm run capture:playwright` | `pnpm run plan:playwright` |
| Ladle | `pnpm run capture:ladle` | `pnpm run plan:ladle` |
| Existing PNGs | `pnpm run capture:png` | `pnpm run plan:png` |

Captures go into `artifacts/`. The preview validates the files and prints the suite and screenshot
names. It runs without a Visualtests token or an upload.

## Upload from GitHub Actions

1. Add your repository to the [Visualtests GitHub App installation](https://github.com/apps/visualtests-dev/installations/new).
   Open [Visualtests](https://app.visualtests.dev) and confirm the repository appears in your
   organization.
2. Set the repository Actions variable `VISUALTESTS_UPLOADS_ENABLED` to `true` after linking.
   The [workflow](.github/workflows/visual.yml) uses GitHub OIDC for uploads.
3. Run **Visual examples** from the default branch and wait for each suite to have an accepted
   build. On a same-repository pull request, change the heading in [the plan card](fixtures/plan.html)
   or a color in [the badge stories](ladle/src/status-badge.stories.jsx). Follow the review link in
   the upload output.

With uploads disabled or on a fork pull request, the workflow still captures and previews the
screenshots. For a local upload, provide a repository upload key as `VISUALTESTS_TOKEN` in your shell
and run `pnpm run upload:playwright`, `pnpm run upload:ladle`, or `pnpm run upload:png` after capture.

See the [Visualtests quick start](https://visualtests.dev/docs/) for help with setup and baselines.
