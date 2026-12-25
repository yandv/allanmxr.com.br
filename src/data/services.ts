import type { Text } from '../i18n/ui';

export interface ServiceFaq {
  question: Text;
  answer: Text;
}

export interface ServiceOffer {
  slug: string;
  eyebrow: Text;
  shortTitle: Text;
  title: Text;
  seoTitle: Text;
  seoDescription: Text;
  cardSummary: Text;
  lead: Text;
  audience: Text;
  timeline: Text;
  engagement: Text;
  painPoints: Text[];
  deliverables: Text[];
  stack: string[];
  relatedStoryIds: string[];
  faqs: ServiceFaq[];
  emailSubject: Text;
  emailHint: Text;
}

export const serviceAreas = [
  { '@type': 'City', name: 'Barueri', containedInPlace: { '@type': 'State', name: 'São Paulo' } },
  { '@type': 'Place', name: 'Alphaville, Barueri - SP' },
  { '@type': 'City', name: 'Osasco', containedInPlace: { '@type': 'State', name: 'São Paulo' } },
  { '@type': 'City', name: 'Santana de Parnaíba', containedInPlace: { '@type': 'State', name: 'São Paulo' } },
  { '@type': 'Place', name: 'Santa Cruz, Rio de Janeiro - RJ' },
  { '@type': 'Place', name: 'Campo Grande, Rio de Janeiro - RJ' },
  { '@type': 'Place', name: 'Bangu, Rio de Janeiro - RJ' },
  { '@type': 'City', name: 'Nova Iguaçu', containedInPlace: { '@type': 'State', name: 'Rio de Janeiro' } },
  { '@type': 'City', name: 'Duque de Caxias', containedInPlace: { '@type': 'State', name: 'Rio de Janeiro' } },
  { '@type': 'City', name: 'Nilópolis', containedInPlace: { '@type': 'State', name: 'Rio de Janeiro' } },
  { '@type': 'City', name: 'São João de Meriti', containedInPlace: { '@type': 'State', name: 'Rio de Janeiro' } },
  { '@type': 'City', name: 'Mesquita', containedInPlace: { '@type': 'State', name: 'Rio de Janeiro' } },
  { '@type': 'City', name: 'Belford Roxo', containedInPlace: { '@type': 'State', name: 'Rio de Janeiro' } },
  { '@type': 'City', name: 'Queimados', containedInPlace: { '@type': 'State', name: 'Rio de Janeiro' } },
  { '@type': 'City', name: 'Itaguaí', containedInPlace: { '@type': 'State', name: 'Rio de Janeiro' } },
  { '@type': 'City', name: 'Seropédica', containedInPlace: { '@type': 'State', name: 'Rio de Janeiro' } },
  { '@type': 'Country', name: 'Brasil' },
];

export const services: ServiceOffer[] = [
  {
    slug: 'sites-e-sistemas-sob-medida',
    eyebrow: { pt: 'Barueri/SP · Zona Oeste e Baixada RJ · Remoto Brasil', en: 'Barueri/SP · West Rio & Baixada RJ · Remote Brazil' },
    shortTitle: { pt: 'Criação de sites e softwares sob medida', en: 'Custom websites and web software' },
    title: {
      pt: 'Criação de sites rápidos e softwares sob medida para empresas em Barueri/SP e no RJ',
      en: 'Fast websites and custom web software for businesses in Barueri/SP and Rio de Janeiro',
    },
    seoTitle: {
      pt: 'Criação de Sites e Sistemas Sob Medida · Barueri/SP, Zona Oeste e Baixada Fluminense (RJ) · Allan Marcelino',
      en: 'Custom Websites & Web Software · Barueri/SP & Rio de Janeiro · Allan Marcelino',
    },
    seoDescription: {
      pt: 'Sites rápidos e softwares sob medida para empresas em Barueri/SP, Campo Grande, Santa Cruz, Nova Iguaçu, Duque de Caxias, Nilópolis, Itaguaí e Seropédica.',
      en: 'Fast websites and custom web software for companies in Barueri/SP, West Rio (Santa Cruz, Campo Grande), Nova Iguaçu, Duque de Caxias, Nilópolis and Itaguaí.',
    },
    cardSummary: {
      pt: 'Sites institucionais rápidos, landing pages que aparecem no Google e sistemas web sob medida para empresas de Barueri/SP, Zona Oeste do RJ (Santa Cruz, Campo Grande) e Baixada Fluminense (Nova Iguaçu, Duque de Caxias, Nilópolis, Itaguaí, Seropédica e região).',
      en: 'Fast business websites, SEO-ready landing pages and custom web apps for companies in Barueri/SP, West Rio (Santa Cruz, Campo Grande) and Baixada Fluminense (Nova Iguaçu, Duque de Caxias, Nilópolis, Itaguaí, Seropédica and nearby).',
    },
    lead: {
      pt: 'Se sua empresa precisa de um site profissional que realmente carrega rápido e aparece no Google, ou de um software sob medida para sair das planilhas (painel administrativo, agendamento, cadastro de clientes, WhatsApp, Pix e NFS-e), eu construo de ponta a ponta com código próprio, sem templates lentos nem mensalidade presa em agência.',
      en: 'Whether your business needs a fast, SEO-ready website that ranks on Google or custom software to replace spreadsheets (admin dashboard, scheduling, CRM, WhatsApp, Pix and invoicing), I build it end to end with clean owned code.',
    },
    audience: {
      pt: 'Empresas, clínicas, escritórios, comércios e prestadores de serviço em Barueri/Alphaville (SP), Santa Cruz, Campo Grande, Nova Iguaçu, Duque de Caxias, Nilópolis, São João de Meriti, Mesquita, Belford Roxo, Queimados, Itaguaí, Seropédica (RJ) e todo o Brasil.',
      en: 'Businesses, clinics, offices and service providers in Barueri/Alphaville (SP), Santa Cruz, Campo Grande, Nova Iguaçu, Duque de Caxias, Nilópolis, São João de Meriti, Mesquita, Belford Roxo, Queimados, Itaguaí, Seropédica (RJ) and across Brazil.',
    },
    timeline: { pt: '1 a 4 semanas conforme escopo', en: '1 to 4 weeks depending on scope' },
    engagement: { pt: 'Escopo e preço fechados · Código seu · Nota fiscal PJ', en: 'Fixed scope & price · You own the code · B2B invoice' },
    painPoints: [
      {
        pt: 'Site atual lento, feito em template pesado, que não abre bem no celular e não aparece nas buscas locais do Google.',
        en: 'Current site is slow, bloated on mobile and invisible in local Google searches.',
      },
      {
        pt: 'Operação da empresa ainda presa em planilhas, grupo de WhatsApp e retrabalho manual todo dia.',
        en: 'Daily operations still stuck in spreadsheets, scattered WhatsApp chats and manual rework.',
      },
      {
        pt: 'Sistemas prontos de mercado cobram caro por usuário, não seguem a regra do seu negócio e não integram com Pix ou WhatsApp.',
        en: 'Off-the-shelf tools charge per seat, do not fit your workflow and lack proper Pix or WhatsApp integrations.',
      },
      {
        pt: 'Quer falar direto com o engenheiro que vai construir e colocar no ar, sem telefone sem fio de vendedor.',
        en: 'You want to work directly with the senior engineer shipping your system, without agency middlemen.',
      },
    ],
    deliverables: [
      {
        pt: 'Sites institucionais e landing pages ultrarrápidas (Astro / Next.js / Cloudflare) já prontas para SEO local no Google e busca por IA.',
        en: 'Ultra-fast websites and landing pages (Astro / Next.js / Cloudflare) engineered for local Google SEO and AI search.',
      },
      {
        pt: 'Sistemas web e softwares customizados (painéis internos, portais de cliente, controle financeiro, agendamentos, catálogos e ERPs enxutos).',
        en: 'Custom web software (internal dashboards, client portals, finance, scheduling, catalogs and lean ERPs).',
      },
      {
        pt: 'Integrações prontas com domínio próprio, HTTPS, e-mail, WhatsApp, cobrança Pix/cartão e emissão de nota fiscal.',
        en: 'Turnkey integrations with custom domain, HTTPS, email, WhatsApp, Pix/card billing and invoicing.',
      },
      {
        pt: 'Hospedagem enxuta e código-fonte 100% seu no GitHub, sem ficar refém de fornecedor.',
        en: 'Lean hosting and 100% source code ownership on GitHub, with zero vendor lock-in.',
      },
    ],
    stack: ['TypeScript', 'Astro', 'Next.js', 'React', 'Node.js', 'C# / .NET', 'Python', 'Java', 'Rust', 'PostgreSQL', 'AWS', 'Azure', 'Cloudflare', 'GCP'],
    relatedStoryIds: [
      'great-softwares/site-import-by-url',
      'great-softwares/custom-domain-domain-connect-ssl',
      'salte/whitelabel-host-brand-isolation',
      'salte/clinic-chat-rest-writes-socket-reads',
    ],
    faqs: [
      {
        question: { pt: 'Você atende empresas da Zona Oeste, Baixada Fluminense (RJ) e Barueri/SP?', en: 'Do you serve businesses in West Rio, Baixada Fluminense (RJ) and Barueri (SP)?' },
        answer: {
          pt: 'Sim. Atuo entre Barueri/Alphaville (SP) e a Zona Oeste do Rio de Janeiro e Baixada Fluminense (Santa Cruz, Campo Grande, Bangu, Nova Iguaçu, Duque de Caxias, Nilópolis, São João de Meriti, Mesquita, Belford Roxo, Queimados, Itaguaí e Seropédica), além de atender projetos 100% remotos para todo o Brasil.',
          en: 'Yes. I split time between Barueri/Alphaville (SP) and West Rio / Baixada Fluminense (Santa Cruz, Campo Grande, Bangu, Nova Iguaçu, Duque de Caxias, Nilópolis, São João de Meriti, Mesquita, Belford Roxo, Queimados, Itaguaí and Seropédica), plus fully remote clients nationwide.',
        },
      },
      {
        question: { pt: 'Qual a diferença para um site feito em Wix ou WordPress pronto?', en: 'How is this different from a Wix or template WordPress site?' },
        answer: {
          pt: 'Performance, segurança e posicionamento no Google. Um site construído sob medida carrega instantaneamente no 4G, tem SEO técnico limpo (sitemap, dados estruturados, Core Web Vitals altos) e não quebra com plugin desatualizado.',
          en: 'Speed, security and Google ranking. A custom-engineered site loads instantly on mobile, ships clean technical SEO (sitemap, structured data, top Core Web Vitals) and never breaks from plugin bloat.',
        },
      },
      {
        question: { pt: 'O código e o domínio ficam no meu nome?', en: 'Do I own the code and domain?' },
        answer: {
          pt: 'Sim, 100% no seu nome e na sua conta. Entrego com nota fiscal PJ, código versionado e custo mensal de infraestrutura mínimo.',
          en: 'Yes, 100% under your name and accounts. Delivered with B2B invoice, versioned code and minimal monthly hosting cost.',
        },
      },
    ],
    emailSubject: {
      pt: '[Serviço] Criação de site ou software sob medida',
      en: '[Service] Custom website or software project',
    },
    emailHint: {
      pt: 'Ex.: Tenho uma empresa em Campo Grande/RJ (ou Barueri/SP) e preciso de um site profissional ou de um sistema interno para gerenciar pedidos e clientes.',
      en: 'E.g., I run a business in Barueri/SP (or Rio de Janeiro) and need a fast website or custom internal web app.',
    },
  },
  {
    slug: 'backend-para-agencias',
    eyebrow: { pt: 'Parceria técnica · White-label ou escopo fechado', en: 'Technical partner · White-label or fixed scope' },
    shortTitle: { pt: 'Backend para agências no-code, n8n e IA', en: 'Backend for no-code, n8n and AI agencies' },
    title: {
      pt: 'Backend Node.js e TypeScript para agências no-code, n8n e IA',
      en: 'Node.js and TypeScript backend for no-code, n8n and AI agencies',
    },
    seoTitle: {
      pt: 'Backend Node.js e TypeScript para Agências n8n e IA · Allan Marcelino',
      en: 'Node.js & TypeScript Backend for n8n and AI Agencies · Allan Marcelino',
    },
    seoDescription: {
      pt: 'Braço técnico sênior em Node.js, TypeScript e Cloudflare para agências no-code, n8n, WhatsApp e IA. APIs, filas, webhooks e integrações em escopo fechado.',
      en: 'Senior Node.js, TypeScript and Cloudflare engineering partner for no-code, n8n, WhatsApp and AI agencies. APIs, queues, webhooks and integrations.',
    },
    cardSummary: {
      pt: 'Quando o fluxo no n8n ou no-code trava em regra de negócio, fila, webhook ou integração com ERP, eu entro no backend em escopo fechado.',
      en: 'When an n8n or no-code workflow hits limits on business logic, queues, webhooks or ERP integrations, I build the backend layer in fixed scope.',
    },
    lead: {
      pt: 'Sua agência vende automações com n8n, WhatsApp e IA, mas trava quando o projeto exige API própria, fila com retentativa, autenticação segura ou integração pesada com ERP e pagamentos. Eu entro como braço técnico sênior por escopo fechado ou white-label.',
      en: 'Your agency ships n8n, WhatsApp and AI automations, but hits a wall when a client needs a custom API, retry queues, secure auth or heavy ERP and payment integrations. I step in as a senior backend partner on a fixed-scope or white-label basis.',
    },
    audience: {
      pt: 'Agências de automação (n8n/Make), estúdios no-code, consultorias de IA/WhatsApp e software houses sem dev backend sênior alocado.',
      en: 'Automation agencies (n8n/Make), no-code studios, AI/WhatsApp consultancies and software houses without a senior backend engineer on staff.',
    },
    timeline: { pt: '1 a 3 semanas por entrega', en: '1 to 3 weeks per delivery' },
    engagement: { pt: 'Escopo fechado ou parceria recorrente · 100% assíncrono · NFS-e PJ', en: 'Fixed scope or ongoing partner · Async-first · B2B invoice' },
    painPoints: [
      {
        pt: 'Fluxo no n8n ou Make quebrando em volume alto, perdendo webhook ou duplicando disparo no WhatsApp.',
        en: 'n8n or Make workflows breaking under load, dropping webhooks or sending duplicate WhatsApp messages.',
      },
      {
        pt: 'Cliente pediu integração com ERP legado (SOAP/XML/REST), banco PostgreSQL ou gateway de pagamento que o no-code não resolve limpo.',
        en: 'A client needs an integration with a legacy ERP (SOAP/XML/REST), PostgreSQL database or payment gateway that no-code cannot handle cleanly.',
      },
      {
        pt: 'Agente de IA inventando número, executando ação sem confirmação ou sem fila/isolamento por cliente (multi-tenant).',
        en: 'AI agent hallucinating numbers, executing writes without confirmation or lacking multi-tenant isolation.',
      },
      {
        pt: 'Precisa entregar rápido com código limpo, documentação e repasse organizado sem contratar CLT.',
        en: 'You need clean, documented production code delivered fast without hiring full-time.',
      },
    ],
    deliverables: [
      {
        pt: 'Microsserviço ou API em TypeScript/Node.js, Python, C# (.NET), Java ou Rust pronta para produção.',
        en: 'Production-ready API or microservice in TypeScript/Node.js, Python, C# (.NET), Java or Rust.',
      },
      {
        pt: 'Camada de webhooks seguros (assinatura HMAC, raw body), idempotência e filas com retentativa.',
        en: 'Secure webhook layer (HMAC verification, raw body), idempotency and retry queues.',
      },
      {
        pt: 'Integrações sob medida com WhatsApp (Cloud API / bridges), LLMs, servidores MCP, CRMs e ERPs.',
        en: 'Custom integrations with WhatsApp (Cloud API / bridges), LLMs, MCP servers, CRMs and ERPs.',
      },
      {
        pt: 'Deploy documentado (AWS, Azure, Cloudflare, GCP ou VPS/Docker), testes automatizados e handoff limpo para a sua equipe.',
        en: 'Documented deploy (AWS, Azure, Cloudflare, GCP or VPS/Docker), automated tests and clean handoff for your team.',
      },
    ],
    stack: ['TypeScript', 'Node.js', 'Python', 'C# / .NET', 'Rust', 'Java', 'PostgreSQL', 'AWS', 'Azure', 'Cloudflare', 'GCP', 'Queues', 'MCP', 'LLMs'],
    relatedStoryIds: [
      'great-softwares/mcp-write-confirmation',
      'salte/model-never-writes-numbers',
      'araute/outbound-webhooks-outbox',
      'salte/whitelabel-host-brand-isolation',
    ],
    faqs: [
      {
        question: { pt: 'Você atua em formato white-label para agências?', en: 'Do you work white-label for agencies?' },
        answer: {
          pt: 'Sim. Posso atuar nos bastidores falando direto com o dono ou tech lead da agência, entregando repositório, deploy e documentação com nota fiscal PJ.',
          en: 'Yes. I can work behind the scenes directly with the agency founder or tech lead, delivering code, deployment and docs with B2B invoicing.',
        },
      },
      {
        question: { pt: 'Como funciona a comunicação e o orçamento?', en: 'How do communication and pricing work?' },
        answer: {
          pt: 'Trabalho de forma assíncrona e objetiva: você envia o contexto por e-mail, eu fecho o escopo, prazo e valor antes de começar, sem surpresa de hora solta.',
          en: 'Async and straightforward: you email the context, I return a clear fixed scope, timeline and price before starting, with no surprise hourly billing.',
        },
      },
      {
        question: { pt: 'Você também cria nodes ou integrações para plugar no nosso n8n?', en: 'Do you build endpoints or integrations to plug into our n8n?' },
        answer: {
          pt: 'Sim. É o padrão mais comum: a agência mantém a orquestração visual no n8n e consome endpoints confiáveis que cuidam de fila, banco, autenticação e integrações críticas.',
          en: 'Yes. That is the most common pattern: your agency keeps visual orchestration in n8n and calls reliable endpoints that handle queues, database, auth and critical integrations.',
        },
      },
    ],
    emailSubject: {
      pt: '[Serviço] Backend para agência no-code/n8n',
      en: '[Service] Backend for no-code/n8n agency',
    },
    emailHint: {
      pt: 'Ex.: Temos um cliente com fluxo no n8n + WhatsApp e precisamos de uma API em Node/TS com fila e integração com ERP.',
      en: 'E.g., We have an n8n + WhatsApp client project and need a Node/TS API with queues and ERP integration.',
    },
  },
  {
    slug: 'nfse-reforma-tributaria',
    eyebrow: { pt: 'Fiscal · Emissor Nacional & IBS/CBS', en: 'Tax & Invoicing · Brazil NFS-e & IBS/CBS' },
    shortTitle: { pt: 'NFS-e Padrão Nacional e Reforma Tributária (IBS/CBS)', en: 'Brazil National NFS-e & Tax Reform (IBS/CBS)' },
    title: {
      pt: 'Integração de NFS-e Padrão Nacional e Reforma Tributária (IBS/CBS · NT 009)',
      en: 'Brazil National NFS-e & Tax Reform (IBS/CBS · NT 009) Backend Integration',
    },
    seoTitle: {
      pt: 'Integração NFS-e Nacional e Reforma Tributária IBS/CBS (NT 009) · Allan Marcelino',
      en: 'Brazil National NFS-e & IBS/CBS Integration (NT 009) · Allan Marcelino',
    },
    seoDescription: {
      pt: 'Adequação de backend para NFS-e Padrão Nacional, DPS no leiaute NT 009, IBS/CBS, NBS, cClassTrib e custódia segura de certificado A1 em escopo fechado.',
      en: 'Backend engineering for Brazil National NFS-e, NT 009 DPS layout, IBS/CBS, NBS, cClassTrib and secure A1 certificate custody in fixed scope.',
    },
    cardSummary: {
      pt: 'Adequação do seu ERP ou SaaS para o Emissor Nacional de NFS-e, grupos IBS/CBS (NT 009), NBS/cClassTrib, mTLS e custódia segura do certificado A1.',
      en: 'Upgrade your ERP or SaaS for Brazil National NFS-e, IBS/CBS groups (NT 009), NBS/cClassTrib, mTLS and secure A1 digital certificate custody.',
    },
    lead: {
      pt: 'Seu SaaS ou ERP precisa emitir NFS-e no Padrão Nacional com os grupos de IBS/CBS (NT 009), resolver rejeições de correlação NBS/cClassTrib ou lidar com certificado A1 e mTLS sem vazar chave nem perder nota no timeout. Já implementei isso em produção e entrego no seu backend em escopo fechado.',
      en: 'Your SaaS or ERP needs to issue Brazil National NFS-e with IBS/CBS groups (NT 009), handle NBS/cClassTrib validation errors, or manage A1 certificates and mTLS without losing invoices on timeout. I have built this in production and deliver it into your backend on a fixed scope.',
    },
    audience: {
      pt: 'ERPs verticais (clínicas, escolas, academias, imobiliárias), plataformas SaaS de cobrança e software houses com emissão própria de NFS-e.',
      en: 'Vertical ERPs (clinics, schools, gyms, real estate), billing SaaS platforms and software houses running their own NFS-e issuance.',
    },
    timeline: { pt: '2 a 3 semanas', en: '2 to 3 weeks' },
    engagement: { pt: 'Escopo fechado · Entrega em homologação e produção · NFS-e PJ', en: 'Fixed scope · Staging & production delivery · B2B invoice' },
    painPoints: [
      {
        pt: 'Rejeições na DPS com o novo leiaute da NT 009 (ex.: erros de correlação LC 116 × NBS × IndOp × cClassTrib ou regras distintas entre Simples e Lucro Presumido/Real).',
        en: 'DPS rejections under the new NT 009 layout (LC 116 × NBS × IndOp × cClassTrib correlation errors or differing rules across Simples vs. Presumido/Real).',
      },
      {
        pt: 'Timeout da prefeitura ou do Emissor Nacional deixando nota emitida lá fora sem confirmação no banco (duplicidade ou limbo fiscal).',
        en: 'Government timeouts leaving invoices authorized upstream with no confirmation in your database (duplicates or fiscal limbo).',
      },
      {
        pt: 'Certificado digital A1 (.pfx/.p12) salvo sem isolamento adequado ou problema de mTLS em ambiente serverless/Cloudflare.',
        en: 'A1 digital certificates (.pfx/.p12) stored without proper isolation or mTLS constraints in serverless/Cloudflare runtimes.',
      },
      {
        pt: 'Necessidade de rotear municípios no Emissor Nacional e prefeituras com sistema próprio (ex.: São Paulo, Barueri, ISSNet, Giss).',
        en: 'Need to route between the National Issuer and municipalities running proprietary web services (São Paulo, Barueri, ISSNet, Giss).',
      },
    ],
    deliverables: [
      {
        pt: 'Geração, assinatura XML e envio da DPS no leiaute atualizado (NT 009) com grupo IBS/CBS, NBS, IndOp e cClassTrib.',
        en: 'DPS XML generation, signing and submission on the updated NT 009 layout with IBS/CBS, NBS, IndOp and cClassTrib.',
      },
      {
        pt: 'Fluxo resiliente de emissão, consulta por chave/DPS, cancelamento e download de DANFSe com recuperação de timeout.',
        en: 'Resilient issuance, lookup by key/DPS, cancellation and DANFSe download with timeout recovery.',
      },
      {
        pt: 'Custódia segura do certificado A1 (criptografia envelope) e camada dedicada de egress mTLS.',
        en: 'Secure A1 certificate custody (envelope encryption) and dedicated mTLS egress layer.',
      },
      {
        pt: 'Testes em homologação (ADN/Sefin Nacional), mapeamento claro de erros e documentação para sua equipe.',
        en: 'Staging tests against National ADN/Sefin, clear error mapping and documentation for your engineering team.',
      },
    ],
    stack: ['TypeScript', 'Node.js', 'Java / Spring', 'C# / .NET', 'Python', 'Rust', 'XML / XMLDSig', 'mTLS', 'NFS-e Nacional (NT 009)', 'AWS', 'Azure', 'Cloudflare', 'GCP'],
    relatedStoryIds: [
      'araute/nfse-lost-response',
      'araute/a1-custody-envelope',
      'araute/fiscal-mtls-egress-container',
      'araute/fiscal-sweeps-per-item-isolation',
    ],
    faqs: [
      {
        question: { pt: 'Você integra direto no Emissor Nacional sem depender de intermediário pago por nota?', en: 'Do you integrate directly with the National Issuer without paying per-invoice intermediaries?' },
        answer: {
          pt: 'Sim. Posso implementar integração direta com o Emissor Nacional (Sefin/ADN via mTLS + assinatura XML) ou adequar uma integração existente se você já usa algum gateway.',
          en: 'Yes. I can build a direct integration with the National Issuer (mTLS + XML signing) or upgrade your existing integration.',
        },
      },
      {
        question: { pt: 'Funciona para empresas do Simples Nacional e do Lucro Presumido/Real?', en: 'Does it cover both Simples Nacional and Lucro Presumido/Real?' },
        answer: {
          pt: 'Sim. As regras de obrigatoriedade e preenchimento dos grupos IBS/CBS variam conforme o regime tributário do emitente, e o motor já trata essa separação sem gerar rejeição.',
          en: 'Yes. IBS/CBS group rules differ by tax regime, and the implementation handles each case cleanly to prevent rejections.',
        },
      },
      {
        question: { pt: 'Meu backend está em Node/TypeScript, Java, C#, Python ou Rust. Você entra no nosso repositório?', en: 'Our backend is in Node/TypeScript, Java, C#, Python or Rust. Can you work inside our repo?' },
        answer: {
          pt: 'Sim, entro direto no seu repositório com PRs limpos e testes (Node/TS, Java/Spring, C#/.NET, Python ou Rust), ou entrego um microsserviço isolado pronto para rodar na AWS, Azure, Cloudflare ou GCP.',
          en: 'Yes, I can work directly inside your repo via clean PRs and tests (Node/TS, Java/Spring, C#/.NET, Python or Rust), or deliver an isolated microservice deployed to AWS, Azure, Cloudflare or GCP.',
        },
      },
    ],
    emailSubject: {
      pt: '[Serviço] Adequação NFS-e Nacional e IBS/CBS (NT 009)',
      en: '[Service] Brazil National NFS-e & IBS/CBS (NT 009)',
    },
    emailHint: {
      pt: 'Ex.: Temos um ERP em Node/TS com ~80 clientes emitindo NFS-e e precisamos adequar para NT 009 / IBS-CBS antes de março.',
      en: 'E.g., We run a Node/TS ERP with ~80 clients issuing NFS-e and need NT 009 / IBS-CBS compliance before March.',
    },
  },
  {
    slug: 'pagamentos-pix-stripe',
    eyebrow: { pt: 'Billing & Financeiro · Produção crítica', en: 'Billing & Payments · Mission-critical' },
    shortTitle: { pt: 'Pagamentos, Pix Automático, Stripe e Webhooks', en: 'Payments, Pix Automático, Stripe & Webhooks' },
    title: {
      pt: 'Engenharia de Pagamentos: Pix, Pix Automático, Stripe e Webhooks à prova de falha',
      en: 'Payments Engineering: Pix, Pix Automático, Stripe & Fault-Tolerant Webhooks',
    },
    seoTitle: {
      pt: 'Integração Pix Automático, Stripe e Webhooks em Produção · Allan Marcelino',
      en: 'Pix Automático, Stripe & Production Webhooks Integration · Allan Marcelino',
    },
    seoDescription: {
      pt: 'Implementação de billing recorrente, Pix Automático, Stripe, Woovi, split, idempotência, webhooks seguros e conciliação em Node.js e TypeScript.',
      en: 'Recurring billing, Pix Automático, Stripe, Woovi, splits, idempotency, secure webhooks and reconciliation in Node.js and TypeScript.',
    },
    cardSummary: {
      pt: 'Checkout, assinaturas, Pix Automático, Stripe/Woovi, split/repasses e webhooks com idempotência e conciliação para nunca cobrar duas vezes.',
      en: 'Checkout, subscriptions, Pix Automático, Stripe/Woovi, payouts and idempotent webhooks with reconciliation so you never double-charge.',
    },
    lead: {
      pt: 'Bug em cobrança custa dinheiro real e destrói confiança. Eu projeto e implemento camadas completas de billing: Pix, Pix Automático, Stripe, boleto, dunning, repasses em lote e conciliação, com idempotência em camadas e ledger auditável.',
      en: 'Billing bugs cost real money and break customer trust. I design and build complete payment layers: Pix, Pix Automático, Stripe, boleto, dunning, batch payouts and reconciliation, backed by layered idempotency and an auditable ledger.',
    },
    audience: {
      pt: 'SaaS B2B/B2C, marketplaces, plataformas de assinatura e sistemas que precisam sair de cobranças frágeis ou migrar de gateway.',
      en: 'B2B/B2C SaaS, marketplaces, subscription platforms and teams replacing brittle billing flows or migrating gateways.',
    },
    timeline: { pt: '2 a 4 semanas', en: '2 to 4 weeks' },
    engagement: { pt: 'Escopo fechado · Testes de falha e conciliação inclusos · NFS-e PJ', en: 'Fixed scope · Failure & reconciliation tests included · B2B invoice' },
    painPoints: [
      {
        pt: 'Cobrança duplicada por clique duplo, retry de rede ou webhook chegando duas vezes fora de ordem.',
        en: 'Double charges caused by double clicks, network retries or out-of-order duplicate webhooks.',
      },
      {
        pt: 'Cliente pagou o Pix ou boleto, o webhook falhou e o acesso não liberou (ou o saldo ficou descasado do banco).',
        en: 'Customer paid Pix or boleto, the webhook failed and access never unlocked (or balances drifted from the bank).',
      },
      {
        pt: 'Precisa implementar Pix Automático (mandatos, agendamentos, retentativas) ou migrar entre gateways (Stripe, Woovi, Asaas, Pagar.me).',
        en: 'Need to ship Pix Automático (mandates, schedules, retries) or migrate across gateways (Stripe, Woovi, Asaas, Pagar.me).',
      },
      {
        pt: 'Repasse para afiliados, profissionais ou sellers feito na mão em planilha toda semana.',
        en: 'Payouts to affiliates, professionals or sellers still reconciled manually in spreadsheets every week.',
      },
    ],
    deliverables: [
      {
        pt: 'Camada de pagamentos com idempotência real (chave de cliente, lock transacional e estado determinístico).',
        en: 'Payments layer with real idempotency (client keys, transactional locks and deterministic state machine).',
      },
      {
        pt: 'Webhooks de entrada (verificação de assinatura com raw body) e saída (outbox pattern com retry).',
        en: 'Inbound webhooks (raw-body signature verification) and outbound webhooks (outbox pattern with retries).',
      },
      {
        pt: 'Reconciliação automática usando a mesma regra de aplicação de estado do webhook (zero divergência).',
        en: 'Automated reconciliation sharing the exact same state transition logic as webhooks (zero drift).',
      },
      {
        pt: 'Assinaturas, upgrades/downgrades com pró-rata, Pix Automático, dunning e repasses em lote.',
        en: 'Subscriptions, prorated plan changes, Pix Automático, dunning and batch payouts.',
      },
    ],
    stack: ['TypeScript', 'Node.js', 'Java', 'C# / .NET', 'Python', 'Rust', 'PostgreSQL', 'Stripe', 'Pix / Pix Automático', 'Woovi', 'AWS', 'Azure', 'Cloudflare', 'GCP'],
    relatedStoryIds: [
      'araute/idempotency-three-layers',
      'araute/pix-automatico-civil-dates',
      'araute/inbound-webhooks-raw-body',
      'salte/gateway-routing-capability-matrix',
    ],
    faqs: [
      {
        question: { pt: 'Você trabalha com Stripe, Woovi, Asaas ou gateway próprio?', en: 'Do you work with Stripe, Woovi, Asaas or custom gateways?' },
        answer: {
          pt: 'Sim. Já construí integrações com Stripe (incluindo conta internacional), Woovi, Pix Automático, boleto e arquitetura multi-gateway com matriz de capacidades.',
          en: 'Yes. I have built integrations with Stripe (including international accounts), Woovi, Pix Automático, boleto and multi-gateway capability routing.',
        },
      },
      {
        question: { pt: 'Você só audita e corrige o billing atual ou também constrói do zero?', en: 'Do you audit and fix existing billing or also build from scratch?' },
        answer: {
          pt: 'Os dois. Muitas vezes o maior retorno vem de uma auditoria focada de 1 semana fechando furos de idempotência, webhook e conciliação no sistema que já está no ar.',
          en: 'Both. Often the highest ROI is a focused 1-week audit closing idempotency, webhook and reconciliation gaps in an existing live system.',
        },
      },
    ],
    emailSubject: {
      pt: '[Serviço] Pagamentos, Pix ou Stripe em produção',
      en: '[Service] Production Payments, Pix or Stripe',
    },
    emailHint: {
      pt: 'Ex.: Usamos Stripe/Woovi no nosso SaaS e precisamos fechar idempotência nos webhooks e adicionar Pix Automático.',
      en: 'E.g., We use Stripe/Woovi in our SaaS and need idempotent webhooks plus Pix Automático support.',
    },
  },
];

export const getServiceBySlug = (slug: string) => services.find((service) => service.slug === slug);
