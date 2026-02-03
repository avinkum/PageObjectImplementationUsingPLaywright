Playwright sample project

Run tests:

```bash
npm test
npm run test:headed
npm run test:debug
```

Generate code interactively (opens the Playwright inspector and records actions):

```bash
npx playwright codegen https://example.com
```

Show last HTML report:

```bash
npx playwright show-report
```

Notes — `src/*` imports and IDE setup

- We configure path mapping in `tsconfig.json` so tests can import page objects using:

```ts
import { HomePage } from 'src/pages';
```

- If you're using VS Code, ensure the workspace uses the project's `tsconfig.json` for IntelliSense:
	- Open the Command Palette → `TypeScript: Select TypeScript Version` → `Use Workspace Version`.
	- Restart the TS server if needed: Command Palette → `TypeScript: Restart TS server`.

- Some editors need a `jsconfig.json` or editor-specific settings; `tsconfig.json` with `baseUrl` and `paths` is the canonical configuration.

Troubleshooting

- If imports like `src/pages` fail at runtime, ensure `tsconfig.json` includes `baseUrl`/`paths` and Playwright is running with TypeScript support (it does by default when using `.ts` tests).
- To run a single test file:

```bash
npx playwright test tests/example.spec.ts -g "homepage has Playwright in title"
```

Artifacts & Logs

- Playwright artifacts (screenshots, videos, traces) and console logs are saved into the `test-results` directory by default. Each test run creates subfolders — console logs are saved as `console.log` inside the per-test subfolder.

- The HTML report is generated into the `playwright-report` folder (configured in `playwright.config.ts`). To view it locally after a test run:

```bash
npx playwright show-report playwright-report
```

- In GitHub Actions the workflow uploads two artifacts: `test-results` and `playwright-report`. Download them from the run's Artifacts panel to inspect screenshots, videos, traces, and `console.log` files.

- Example paths to check locally after a run:

  - `test-results/<test-name>-<worker>/console.log` — per-test console output
  - `test-results/*/screenshot.png` — screenshots captured on failure
  - `playwright-report/index.html` — HTML report (open in browser)

CI (GitHub Actions)

- A sample GitHub Actions workflow is included at `.github/workflows/playwright-ci.yml`. It:
  - installs dependencies (`npm ci`)
  - installs Playwright browsers (`npx playwright install --with-deps`)
  - runs tests (`npx playwright test`)
  - uploads `test-results` and `playwright-report` as job artifacts

*** End Patch
