# Detailed Step-by-Step: TypeScript + Express Server

These steps describe how the Express server in this repo is set up and how to run it locally.

1) Prerequisites

- Node.js (v14+) and npm installed. Verify:

```bash
node -v
npm -v
```

2) Open the project folder

```bash
cd "classroom-backend"
```

3) Install runtime and dev dependencies

Runtime (Express):

```bash
npm install express
```

Recommended dev dependencies (if not already present):

```bash
npm install -D typescript tsx @types/node @types/express
```

4) Project config (already applied in this repo)

- `tsconfig.json` should set `rootDir` to `./src` and `outDir` to `./dist`.
- Enable `esModuleInterop` and `allowSyntheticDefaultImports` to allow default imports from CommonJS modules.

5) Server entry (`src/index.ts`)

The repository contains `src/index.ts`. It uses JSON middleware and exposes `GET /` which returns a short JSON message. The file currently defines the port with `const PORT = 5000`.

If you want the server to listen on port 8000 (as originally requested), change the `PORT` constant in `src/index.ts` to `8000`.

Example `src/index.ts` (present in the repo):

```ts
import express from "express";

const app = express();
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Hello from TypeScript Express server!" });
});

const PORT = 5000; // change to 8000 if desired
app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}/`);
});
```

6) NPM scripts

This repo includes helpful scripts in `package.json`:

- `npm run dev` — run the TypeScript entry directly with `tsx` (no build step).
- `npm run build` — compile TypeScript to `dist`.
- `npm start` — run the compiled `dist/index.js`.

7) Run the server

Development (fast reload with `tsx`):

```bash
npm run dev
```

Build and run production-style:

```bash
npm run build
npm start
```

8) Verify the server is running

In a separate terminal:

```bash
curl http://localhost:5000/
# expected: { "message": "Hello from TypeScript Express server!" }
```

If you changed the port to `8000`, use that port in the curl command.

9) Changing the port to 8000

Open `src/index.ts` and change:

```ts
const PORT = 5000;
```

to

```ts
const PORT = 8000;
```

Then restart the server.

10) Troubleshooting

- If TypeScript compilation errors occur, run `npm run build` to see diagnostics.
- If `express` import fails at runtime, ensure `esModuleInterop` and `allowSyntheticDefaultImports` are set in `tsconfig.json`.
- If port is already in use, pick a different port or stop the conflicting service.

Files referenced:

- [src/index.ts](src/index.ts) — server entry
- [package.json](package.json) — scripts and dependencies
- [tsconfig.json](tsconfig.json) — TypeScript configuration
