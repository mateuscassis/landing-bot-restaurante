# MCA TECH

Landing page institucional, captação qualificada de leads e CRM simplificado da MCA TECH.

## Tecnologias

- React 19 e Vite
- Vercel Functions
- Supabase/PostgreSQL
- Supabase Auth
- Lucide React

## Executar localmente

```bash
npm install
cp .env.example .env
npm run dev
```

Configure as variáveis antes de testar o formulário ou o painel.

## Supabase

1. Crie um projeto no Supabase.
2. Execute as migrations de `supabase/migrations/` em ordem crescente pelo SQL Editor.
3. Configure Authentication com e-mail/senha.
4. Crie o usuário administrativo no Supabase Auth.
5. Insira na tabela `profiles` uma linha com o `id` do usuário e `role = 'admin'`.
6. Configure no Vercel:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

Nunca exponha `SUPABASE_SERVICE_ROLE_KEY` no front-end.

## Leads

O endpoint `POST /api/leads` valida os dados, calcula o score, evita duplicidade em 24 horas e insere o lead no Supabase. Sem credenciais, o envio retorna uma mensagem segura informando que o armazenamento não está configurado.

## Painel

Acesse `/admin`. O painel usa Supabase Auth e RLS para restringir o acesso aos usuários administrativos definidos em `profiles`.

## SEO e marketing

O projeto inclui metadata, dados estruturados, `robots.txt` e `sitemap.xml`. Meta Pixel, GA4 e outras integrações devem ser configuradas somente após definir credenciais e consentimento aplicável.

## Build

```bash
npm run build
npm run preview
```
