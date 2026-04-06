# NextJS React Test Site

Requires:

- NodeJS installed
- A running copy of the database: https://github.com/FrameworkBenchFullStack-RepPack/database-seed

## Build and run:

Do this when you need to run the server for benchmarking purposes.

Install dependencies:

```sh
npm install-clean
```

Build server:

```sh
npm run build
```

Run server:

```sh
DATABASE_URL=postgresql://USER:PASS@localhost:PORT/benchmark PORT=4321 npm run start
```

When server is ready, it logs:

```sh
▲ Next.js <YOUR_VERSION>
- Local:         http://localhost:4321
- Network:       <YOUR_IP:PORT>
✓ Ready in <START_TIME_MS>ms
```

## Run test-server for development:

Do this if you need a quick preview of the website, or are actively working on it.

Install dependencies:

```sh
npm install
```

Add a `.env` file that points to the database:

```
DATABASE_URL=postgresql://benchmark:benchmark@localhost:5432/benchmark
PORT=4321
```

Run the development server:

```sh
npm run dev
```
