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

O projeto inclui metadata, dados estruturados, `robots.txt` e `sitemap.xml`.

### Meta Pixel e consentimento

- Configure `VITE_META_PIXEL_ID=2393139811462030` no ambiente **Production** do Vercel. O Pixel só inicializa em builds de produção, nunca em desenvolvimento ou em `/admin`.
- O Pixel e os eventos só são carregados após consentimento da categoria Marketing. Nenhum `noscript` contorna essa escolha.
- PageView é enviado uma vez por rota pública carregada. ViewContent ocorre quando cada card de solução entra em vista; Contact no clique do Instagram; FormStart no primeiro foco do formulário; Lead somente após confirmação de gravação pelo backend.
- Os eventos não incluem dados pessoais. O `event_id` associado ao lead é retornado ao navegador e enviado como `eventID` do evento Lead, preparado para deduplicação futura com CAPI. CAPI não está ativada.
- UTMs e `fbclid` são guardados apenas na sessão do navegador após consentimento de Marketing e associados ao lead com esse consentimento. O painel mostra a origem e campanha.
- A categoria Analíticos está disponível no controle de consentimento, mas nenhum fornecedor analítico está ativo no momento.
- A política de privacidade e a operação de consentimento precisam de revisão jurídica antes do lançamento.
- Antes de publicar esta versão, execute `supabase/migrations/202612040004_meta_attribution.sql` no SQL Editor para adicionar `fbclid` e `meta_event_id` ao banco existente.

## Build

```bash
npm run build
npm run preview
```
