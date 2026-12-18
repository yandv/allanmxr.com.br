---
title: EHCloset
role: Criador e Engenheiro Full Stack
period: '2026, em produção'
summary: "Catálogo público de moda com afiliados, admin mobile-first, bot de WhatsApp e monitor de estoque em produção, com mais de 1.460 peças ativas e 41 looks."
order: 4
stack: [TypeScript, React 19, Vite, TanStack Router, TanStack Query, nuqs, Tailwind CSS, Cloudflare Workers, Durable Objects, D1, KV, R2, WhatsApp Cloud API, Playwright]
links:
  - href: https://www.ehcloset.com
    label: Acessar o EHCloset
resume:
  summary: "Plataforma de catálogo de moda e afiliados em produção (>1.460 peças ativas, 41 looks): duas SPAs em React 19, Vite, TanStack Query (cache IndexedDB + ETag 304) e orçamento de bundle de 150 KB gzip, 4 Cloudflare Workers (D1, KV, R2), bot de WhatsApp com Durable Objects, enriquecimento com LLM, monitor de estoque em VPS e testes E2E em Playwright."
  order: 0
---

## O problema

Quem trabalha com links de afiliados em lojas de moda (Nike, Renner, Riachuelo, C&A) perde horas entrando em painéis diferentes só para gerar links, e depois ainda sofre com link que esgota ou quebra sem aviso. Do outro lado, quem chega pela bio do Instagram quer achar rápido a peça de um vídeo por loja, cor, tamanho ou categoria, sem ficar caçando nos destaques.

O **EHCloset** resolve os dois lados num sistema só em produção: um bot no WhatsApp que transforma URLs em links de afiliado e alimenta o catálogo automaticamente, um closet público rápido em `www.ehcloset.com` (hoje com mais de 1.460 peças ativas, 324 encerradas e 41 looks) e um painel interno mobile-first em `admin.ehcloset.com` para gerenciar catálogo, looks, roteiros de vídeo, alertas, cliques e vendas.

## Arquitetura em alto nível

- **Closet público (`ehl-closet`, `www.ehcloset.com`):** SPA em React 19, Vite, TanStack Router e `nuqs` (todo o estado de filtros vive na URL). Busca instantânea no navegador que entende loja, categoria, gênero, plural e cores parecidas, ordenando por semelhança. Um Worker na borda injeta título, meta tags, dados estruturados e `/llms.txt` por rota a partir do JSON publicado no R2, mantendo assets estáticos fora de cota de script.
- **Painel interno (`ehl-admin`, `admin.ehcloset.com`):** SPA separada, construída mobile-first (390 px, alvos de toque de 44 px, folhas inferiores no celular e gavetas/diálogos no desktop). Usa TanStack Query com persistência de 7 dias em IndexedDB, revalidação por `If-None-Match` (304) e fila por entidade para mutações sem condição de corrida.
- **Bot de WhatsApp (`bot-afiliados`):** webhook da Meta Cloud API em Cloudflare Workers. Gera links Awin localmente sem chamada externa, integra a API da C&A, usa uma cascata de enriquecimento com LLM (Anthropic) para nomear peças e enfileira lotes em Durable Objects com alarms para nunca estourar tempo de requisição.
- **API, redirects e crons (`ehl-site`):** redirecionamento `/p/{id}` em três camadas (memória, KV e D1 no miss), API autenticada com Google Sign-In no mesmo host do admin (cookie sem CORS), rollup diário de cliques e sincronização horária de vendas da Awin.
- **Monitor e sync na VPS:** verifica páginas de produto duas vezes ao dia (e a cada 10 minutos para peças marcadas), envia alertas de estoque no WhatsApp e sincroniza vendas da Minha C&A a cada 3 horas.

## Decisões de arquitetura

- **Builds e Workers separados com orçamento travado.** Closet e admin rodam em builds separados para nenhum texto ou código interno vazar no bundle público. Um script no CI/build falha se a entrada passar de 150 KB gzip no closet ou 155 KB no admin.
- **Service binding com fallback gracioso.** O bot conversa com o catálogo via `CATALOG` service binding na Cloudflare, sem passar pela internet pública. Se o catálogo estiver lento (>3 s) ou fora do ar, o bot responde com o link de afiliado direto para não travar a operação.
- **Persistência e revalidação sem tela em branco.** O catálogo inteiro do admin fica no IndexedDB com hash de schema; recarregar mostra os dados na hora e confirma com o servidor em segundo plano via ETag/304.
- **Testes E2E offline mobile-first.** A suíte em Playwright roda todos os fluxos críticos em perfis de iPhone 13 e Pixel 7 antes do desktop, com toda a rede mockada contra os dois Workers rodando em `wrangler dev`.
