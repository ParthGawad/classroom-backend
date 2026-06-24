# Setup Notes: TypeScript Express Server

1. Ensure you are in the `classroom-backend` folder.

2. Install runtime dependency:

```bash
npm install express
```

3. Dev runner is already available via `tsx` (installed as devDependency). To run in development without a build:

```bash
npm run dev
```

4. To build and run the compiled output:

```bash
npm run build
npm start
```

5. Files added:

- `src/index.ts` — Express server that listens on port `8000`, uses JSON middleware, and exposes `GET /` returning a short message.
- `tsconfig.json` — updated `rootDir`/`outDir` and enabled `esModuleInterop`/`allowSyntheticDefaultImports`.
- `package.json` — scripts `dev`, `build`, and `start` and `express` as a dependency.

6. What the server does:

- Uses `express.json()` middleware.
- `GET /` returns `{ message: "Hello from TypeScript Express server!" }`.
- On start it logs the URL: `Server listening at http://localhost:8000/`.
