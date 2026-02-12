# Starter Next.js + Prisma + Better Auth

Kit inicial minimo produtivo para iniciar projetos com autenticacao completa, banco relacional e testes prontos.

## Para quem e este starter

- Times e devs que querem sair do zero com estrutura real de app.
- Projetos SaaS e backoffice que precisam de login/cadastro e rota protegida desde o dia 1.
- Quem prefere onboarding simples, sem excesso de camadas no inicio.

## Stack

- Next.js (App Router)
- React + TypeScript
- Prisma + PostgreSQL
- Better Auth (email e senha)
- shadcn/ui + Tailwind CSS
- Biome (lint/format)
- Vitest (unitario)
- Playwright (smoke E2E)

## Decisoes de arquitetura

- Package manager oficial: `pnpm`
- Banco local padrao: PostgreSQL via `docker compose`
- Escopo do template: Core + Auth
- Rotas prontas:
  - `GET/POST /api/auth/[...all]`
  - `GET /login`
  - `GET /register`
  - `GET /dashboard` (protegida)

## Pre-requisitos

- Node.js LTS (20+ recomendado)
- pnpm 10+
- Docker + Docker Compose

## Quickstart (5 passos)

1. Instale dependencias:

```bash
pnpm install
```

2. Configure ambiente:

```bash
cp .env.example .env
```

3. Suba o PostgreSQL local:

```bash
pnpm db:up
```

4. Rode migracoes:

```bash
pnpm db:migrate
```

5. Inicie a aplicacao:

```bash
pnpm dev
```

Acesse `http://localhost:3000`.

## Scripts principais

- `pnpm dev`: sobe o app em desenvolvimento.
- `pnpm build`: gera build de producao.
- `pnpm start`: inicia build de producao.
- `pnpm lint`: valida estilo e regras com Biome.
- `pnpm format`: formata codigo com Biome.
- `pnpm typecheck`: checa tipos TypeScript.
- `pnpm check`: `lint + typecheck + test`.
- `pnpm test`: roda testes unitarios (Vitest).
- `pnpm test:e2e`: roda smoke E2E (Playwright).
- `pnpm db:up`: sobe PostgreSQL via Docker.
- `pnpm db:down`: derruba containers do compose.
- `pnpm db:migrate`: cria/aplica migracoes localmente.
- `pnpm db:deploy`: aplica migracoes em CI/producao.
- `pnpm db:reset`: reseta banco local com Prisma.

## Variaveis de ambiente

Arquivo `.env.example`:

```env
DATABASE_URL="postgresql://myuser:mypassword@localhost:5432/myapp?schema=public"
BETTER_AUTH_SECRET="replace-with-a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
```

As tres variaveis sao obrigatorias no startup. Se faltar alguma, o app falha com erro explicito.

## Estrutura de pastas (essencial)

```txt
app/
  api/auth/[...all]/route.ts  # handler Better Auth
  login/page.tsx              # tela de login
  register/page.tsx           # tela de cadastro
  dashboard/page.tsx          # rota protegida
components/
  login-form.tsx
  register-form.tsx
  logout-button.tsx
  ui/                         # componentes shadcn utilizados no core
lib/
  auth.ts                     # servidor: setup Better Auth + Prisma
  auth-client.ts              # cliente: SDK auth
  env.ts                      # validacao de variaveis de ambiente
prisma/
  schema.prisma
  migrations/
tests/
  unit/
  e2e/
```

## Fluxo de autenticacao

1. Usuario acessa `/login` ou `/register`.
2. Formulario chama Better Auth no cliente (`authClient.signIn/signUp`).
3. Better Auth persiste usuario/sessao no Postgres via adapter Prisma.
4. Ao autenticar, usuario e redirecionado para `/dashboard`.
5. Se tentar acessar `/dashboard` sem sessao, o app redireciona para `/login?callbackURL=/dashboard`.

## Banco de dados e migracoes

- Schema principal em `prisma/schema.prisma`.
- Para desenvolvimento: `pnpm db:migrate`.
- Para CI/producao: `pnpm db:deploy`.
- Se precisar limpar tudo no local: `pnpm db:reset`.

## Testes

### Unitario (Vitest)

- `tests/unit/utils.test.ts`: valida utilitario `cn`.
- `tests/unit/login-form.test.tsx`: valida render e submit do formulario de login.

### Smoke E2E (Playwright)

- `tests/e2e/auth.spec.ts` cobre:
  - redirecionamento anonimo para `/login`;
  - cadastro + acesso a `/dashboard`.

## CI

- `.github/workflows/ci.yml`
  - install
  - lint
  - typecheck
  - unit tests

- `.github/workflows/playwright.yml`
  - sobe Postgres como service
  - aplica migracoes
  - executa smoke E2E
  - publica report apenas em falha/cancelamento

## Troubleshooting

- Porta 5432 ocupada:
  - altere mapeamento no `docker-compose.yml` e ajuste `DATABASE_URL`.
- Erro de variavel ausente:
  - copie `.env.example` para `.env` e confira os tres campos obrigatorios.
- Migrou schema e quebrou no local:
  - rode `pnpm db:reset` e reaplique migracoes.
- E2E falhando no primeiro run:
  - confira se o Postgres esta ativo e se as migracoes foram aplicadas.

## Como evoluir este starter

- Adicionar modulos opcionais (billing, filas, cache, observabilidade).
- Criar pasta `examples/advanced` para funcionalidades nao essenciais.
- Expandir testes E2E para fluxo de login invalido, logout e expiracao de sessao.
