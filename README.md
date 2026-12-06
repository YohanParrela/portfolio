# Portfólio — Sites & Automações

Portfólio pessoal desenvolvido em **React + Vite + TypeScript + Tailwind CSS + Framer Motion**, no estilo **Dark Tech Minimal** inspirado no [21st.dev](https://21st.dev).

## Como personalizar com seus dados e links da Vercel

Tudo fica concentrado em um único arquivo: [`src/data/portfolio.ts`](src/data/portfolio.ts).

1. **Perfil e contatos:** edite `PORTFOLIO.profile` (nome, e-mail, WhatsApp, GitHub, LinkedIn e opcionalmente `resumeUrl: '/curriculo.pdf'`).
2. **Projetos (Sites e Automações):** edite o array `PORTFOLIO.projects`:
   - Coloque o link real da Vercel em `liveUrl`.
   - **Print local (mais rápido):** salve a imagem do site em `public/previews/meu-projeto.png` e aponte `previewImage: '/previews/meu-projeto.png'`.
   - **Preview automático pela URL:** basta deixar `previewImage: ''` — o componente tenta gerar a pré-visualização automaticamente a partir do `liveUrl`.
3. **Stack:** ajuste ou adicione tecnologias em `PORTFOLIO.stack`.

## Comandos

```bash
npm install
npm run dev      # servidor local
npm run build    # build de produção (pronto para Vercel)
npm run preview  # pré-visualização do build
```
