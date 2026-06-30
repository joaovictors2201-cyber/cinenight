# CINENIGHT

Página pessoal para escolher o filme da noite, pipoca, bebida e horário da sessão.

## Arquitetura

- `public/` — frontend estático (HTML/CSS/JS puro). Nunca fala diretamente com o TMDb.
- `api/tmdb.js` — backend (função serverless da Vercel). É o único lugar que conhece a `TMDB_API_KEY` e faz as chamadas para a API do TMDb.

## Rodar localmente

1. Instale a Vercel CLI: `npm i -g vercel`
2. Copie `.env.example` para `.env` e cole sua chave do TMDb:
   ```
   TMDB_API_KEY=sua_chave_aqui
   ```
3. Rode:
   ```
   vercel dev
   ```
4. Acesse `http://localhost:3000`

## Publicar (Vercel)

1. Crie um repositório no GitHub com esse projeto e importe na Vercel (vercel.com/new).
2. Em **Settings > Environment Variables**, adicione `TMDB_API_KEY` com sua chave.
3. Deploy. Pronto, a página fica disponível numa URL pública.
