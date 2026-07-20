# UNILUNE Sdn Bhd — Corporate Website

Static single-page corporate site. **No server, no database, no Manus dependency.**
Built with React 19 + TypeScript + Vite 7 + Tailwind CSS v4.

The contact form submits directly to [Web3Forms](https://web3forms.com), which
forwards each inquiry to your email. Nothing is stored server-side.

## Setup

```bash
pnpm install
cp .env.example .env   # then paste your Web3Forms access key into .env
pnpm dev               # http://localhost:5173
```

### Environment variable

| Variable | Purpose |
|---|---|
| `VITE_WEB3FORMS_ACCESS_KEY` | Web3Forms access key. Get one free at https://web3forms.com by entering the email that should receive inquiries. Safe to expose in client code. |

## Build

```bash
pnpm build     # outputs static files to ./dist
pnpm preview   # preview the production build locally
```

## Deploy (Cloudflare Pages)

1. Push this repo to GitHub.
2. Cloudflare Pages → Create project → connect the repo.
3. Build settings:
   - Framework preset: **None** (or Vite)
   - Build command: `pnpm build`
   - Build output directory: `dist`
4. Environment variables → add `VITE_WEB3FORMS_ACCESS_KEY` with your key.
5. Custom domain → add your domain and follow the DNS instructions.

## Structure

```
client/
  index.html
  public/images/     # hero / section background images
  src/
    App.tsx          # routes (single page)
    main.tsx         # entry point
    pages/Home.tsx   # the whole site + contact form (Web3Forms)
    components/       # Layout, ErrorBoundary, ui/ (shadcn)
    contexts/         # Theme + Language (EN/JA)
    lib/ hooks/
vite.config.ts
```
