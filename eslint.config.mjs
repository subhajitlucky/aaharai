import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // eslint-plugin-react-hooks 7.1 added set-state-in-effect. Five existing
    // pages read localStorage in an effect on mount; refactoring those to
    // useSyncExternalStore is tracked separately from dependency updates.
    // Re-enable once those sites are migrated.
    rules: {
      "react-hooks/set-state-in-effect": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "playwright-report/**",
    "test-results/**",
    "blob-report/**",
    "playwright/.cache/**",
    // Playwright browser binaries (see PLAYWRIGHT_BROWSERS_PATH). These are
    // minified bundles, not source, and will otherwise fail type-aware rules.
    ".playwright-browsers/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
