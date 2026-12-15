# Rerun one Playwright screenshot

Use a subset build to check one screenshot against the full reference for its suite. This example
reruns the **Team plan** card and leaves the contact link out of the review.

Follow the [Playwright setup](../README.md#capture-and-preview) first. Change the price in
[the plan fixture](../fixtures/plan.html) from `$24` to `$29`, then capture and preview just the card.

```sh
pnpm exec playwright test --grep "shows the team plan"
pnpm exec visualtests upload artifacts/playwright --suite playwright --require-sidecars --subset --dry-run --json
```

The preview should show mode `subset` and exactly one screenshot, `pricing/team-plan`.

To review the result, use a branch other than the default branch and set `VISUALTESTS_TOKEN` to
your repository upload key. The `playwright` suite needs a full baseline from the default branch.

```sh
pnpm exec visualtests upload artifacts/playwright --suite playwright --require-sidecars --subset
```

Follow the review link in the upload output. Expect one changed screenshot and zero removals.
`pricing/contact-link` is outside this review. Keep running the full suite on the default branch
to refresh the baseline, and use a full build when you want to check screenshot removals.
