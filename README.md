# Bruno Schallenberger — Portfolio

Portfolio em Next.js (App Router) com tema “terminal” e conteúdo PT/EN.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build / export estático

Este projeto está configurado com `output: "export"` em `next.config.ts`.

```bash
npm run build
```

O output fica em `out/`.

## Deploy

### Vercel
- Importe o repositório
- Build command: `npm run build`
- Output directory: `out`

### GitHub Pages (exemplo)
1. Rode `npm run build`
2. Publique a pasta `out/` (por exemplo via workflow ou manualmente)

## Personalização
- Conteúdo: `app/content/pt.ts` e `app/content/en.ts`
- Tema/estilos: `app/globals.css`
- Layout principal: `app/ClientApp.tsx`

