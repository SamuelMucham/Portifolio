# Portfólio

Site pessoal em Next.js 14 + TypeScript (App Router).

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Onde colocar suas informações

Tudo fica em **`lib/data.ts`**: nome, cargo, apresentação, cartões do "Sobre", trajetória,
habilidades, projetos e contatos. O que está como exemplo precisa ser trocado antes de publicar.

- **Foto:** coloque em `public/images/` e escreva `photo: "/images/foto.jpg"`.
- **Currículo:** coloque o PDF em `public/` e escreva `cv: "/curriculo.pdf"` (o botão só aparece se houver arquivo).
- **Projetos:** preencha `href` (site no ar) e `repo` (código). Sem link, aparece "Link em breve".
- **Indicadores do topo:** `STATS`. "Anos de experiência" só aparece se você preencher o valor.

## Publicar na Vercel

O `vercel.json` já força o preset Next.js. Defina `NEXT_PUBLIC_SITE_URL` com o endereço final do site.
