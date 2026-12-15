import { registerVisualtests } from "@visualtests/cypress";
import { defineConfig } from "cypress";

export default defineConfig({
  screenshotsFolder: "artifacts/cypress",
  viewportWidth: 1024,
  viewportHeight: 720,
  e2e: {
    setupNodeEvents(on, config) {
      on("after:run", registerVisualtests(on, config));
    },
  },
});
