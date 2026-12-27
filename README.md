This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Contact submissions

The contact form posts to `/api/contact`, which keeps messages in `data/submissions.json`.

To read them, set `ADMIN_TOKEN` to a long random value in the server's environment and send it
as a bearer token:

```
curl -H "Authorization: Bearer $ADMIN_TOKEN" https://your-site/api/contact
```

- With no `ADMIN_TOKEN` set, nobody can read submissions.
- `docker compose up` refuses to start until `ADMIN_TOKEN` is set (in your shell or in `.env`,
  which git ignores).
- The token is never taken from the URL.
- Each address may send 5 messages in 10 minutes; a message may be at most 10 kB; fields are
  checked for type and length.

`npm test` runs the tests of these rules.
