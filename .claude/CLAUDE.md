# Pivo.Labs — Contexto Técnico

## Propósito
Playground pessoal para experimentar com IA, automação, agentes e novas ideias. Pode virar produto/framework reutilizável em V8.Tech.

## Stack
- **Linguagem:** TypeScript
- **Framework:** Next.js 15+ (App Router)
- **API:** Anthropic SDK (`@anthropic-ai/sdk`)
- **Styling:** Tailwind CSS
- **Deployment:** Vercel (quando necessário)

## Arquitetura

```
pivo-labs/
├── app/                  # Next.js App Router
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home
│   └── api/             # API routes (Claude integrations)
├── lib/
│   ├── claude.ts        # Anthropic SDK client & helpers
│   └── utils.ts         # Utilities
├── components/          # React components (se necessário)
├── public/              # Static assets
└── .claude/             # Claude Code configuration
```

## Padrões

**API Routes:**
- `/api/chat` — conversation endpoint
- `/api/analyze` — document/code analysis
- `/api/agents` — agent orchestration

**Claude SDK:**
- Use `ANTHROPIC_API_KEY` env var (`.env.local`)
- Sempre com `temperature` e `max_tokens` explícitos
- Error handling: catch `APIError` para rate limits/auth

**TypeScript:**
- Strict mode ativado
- Path aliases: `@/lib`, `@/components` via tsconfig
- Tipos primeiro: define interfaces antes de implementar

## Decisões Técnicas

### Por que TypeScript + Next.js?
- Refatorável conforme ideas mudam (playground → produto)
- Full-stack: backend (API routes) + frontend (React) sem setup extra
- Anthropic SDK em TypeScript é excelente
- Deploy trivial em Vercel
- Reutilizável em V8.Tech se virar framework

### Por que não Python/FastAPI?
- Menos refatorável em mudanças
- Se vira UI, precisa frontend separado
- TypeScript foi escolhido pra ser mais "product-ready"

## Como rodar

```bash
# Setup
npm install

# Dev
npm run dev
# Acessa http://localhost:3000

# Build
npm run build
npm start
```

## Variáveis de Ambiente

Cria `.env.local`:
```
ANTHROPIC_API_KEY=sk-ant-...
```

## Permissões Claude Code

Já configuradas em `.claude/settings.json`:
- Bash para npm/git
- GitHub connector para versionamento
- Read-only file operations

## Próximos Passos

1. Instalar dependências: `npm install`
2. Criar `.env.local` com `ANTHROPIC_API_KEY`
3. Rodar dev server: `npm run dev`
4. Começar a experimentar em `app/page.tsx`
