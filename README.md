# KIXIMA.NET — Frontend Corporativo

Website corporativo da KIXIMA.NET, um e-marketplace B2B que liga compradores a fornecedores e automatiza o ciclo transaccional do catálogo ao pagamento.

## Tecnologias

- React 19 + Next/Vinext
- Vite
- TypeScript
- Cloudflare Workers
- D1 + Drizzle para avaliações e feedback

## Executar localmente

Requisitos: Node.js 22.13 ou superior.

```bash
npm install
npm run dev
```

Criar a versão de produção:

```bash
npm run build
```

## Estrutura principal

- `app/page.tsx` — página corporativa.
- `app/Feedback.tsx` — avaliações e recolha de feedback.
- `app/api/feedback/route.ts` — API de feedback.
- `app/identity.css` — fonte global da identidade KIXIMA.
- `app/globals.css` — componentes e layout base.
- `app/brand-overrides.css` — módulos específicos da experiência corporativa.
- `db/` e `drizzle/` — esquema e migração da base de dados.
- `public/` — logótipos, imagens sectoriais e cartão social.
- `docs/KIXIMA_IDENTITY_SYSTEM.md` — regras para todas as páginas e personas.

## Personas abrangidas pelo sistema visual

- Comprador
- Fornecedor
- Company Admin
- Financeiro
- Administrador do Sistema

Todas herdam a mesma identidade institucional. O atributo `data-persona` altera apenas o papel semântico dos acentos e não cria uma identidade paralela.

## Base de dados

O frontend usa a ligação lógica `DB` configurada em `.openai/hosting.json`. Depois de alterar `db/schema.ts`, gere uma nova migração:

```bash
npm run db:generate
```

## Segurança

O pacote não inclui ficheiros `.env`, tokens, credenciais, chaves privadas, dependências instaladas ou ficheiros temporários de build.
