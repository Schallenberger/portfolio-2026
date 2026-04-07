# Bruno Schallenberger — Portfolio

Portfolio em Next.js (App Router) com tema “terminal” e conteúdo PT/EN.

## Rodar localmente

```bash
npm install
npm run dev
```

## Windows (se `npm install` falhar com script-shell)

Se você tiver `npm config get script-shell` apontando para `bash`, pode ajustar para o `cmd.exe` localmente (não versionado):

```bash
npm config set script-shell "C:\\Windows\\System32\\cmd.exe"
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

