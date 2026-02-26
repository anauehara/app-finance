# app-finance

Aplicação web para acompanhamento de investimentos. O usuário registra o valor atual de cada investimento manualmente e o sistema armazena o histórico, exibindo um gráfico de linha com a evolução ao longo do tempo.

---

## Funcionalidades

- Registrar o valor atual de um investimento informando tipo, nome e valor
- Criar investimentos automaticamente no primeiro registro (sem etapa separada)
- Listar todos os investimentos cadastrados
- Visualizar o histórico de valores de cada investimento em gráfico de linha
- Consultar tabela com todos os registros ordenados por data

---

## Arquitetura

O projeto é dividido em duas aplicações independentes: **frontend** e **backend**.

```
app-finance/
├── frontend/   # React + Vite
└── backend/    # Node.js + Fastify + Prisma
```

### Backend — Clean Architecture

As regras de negócio são completamente independentes de frameworks e banco de dados. A troca de qualquer tecnologia (Fastify, Prisma, PostgreSQL) afeta apenas sua camada correspondente.

```
backend/src/
├── domain/
│   ├── entities/           # Objetos puros do domínio (Investment, Entry)
│   └── repositories/       # Interfaces/contratos (IInvestmentRepository, IEntryRepository)
│
├── application/
│   └── usecases/           # Regras de negócio
│       ├── LogInvestmentValue.js     # Registra valor (cria investimento se necessário)
│       ├── GetAllInvestments.js
│       ├── GetInvestmentHistory.js
│       ├── CreateInvestment.js
│       └── AddEntry.js
│
├── infrastructure/
│   ├── database/           # Configuração do Prisma Client
│   └── repositories/       # Implementações concretas com Prisma
│
├── interfaces/
│   └── http/
│       ├── routes/         # Rotas HTTP (Fastify)
│       └── server.js       # Configuração do servidor
│
└── main.js                 # Composição: instancia repositórios, use cases e servidor
```

**Fluxo de uma requisição:**

```
HTTP Request → Route → Use Case → Repository Interface → Prisma → PostgreSQL
```

### Frontend

```
frontend/src/
├── services/
│   └── api.js              # Todas as chamadas HTTP centralizadas
├── pages/
│   ├── Home.jsx            # Lista de investimentos + formulário de registro
│   └── Detail.jsx          # Gráfico de linha + tabela de histórico
├── components/ui/          # Componentes de interface (Button, Card, Input, Badge...)
└── lib/
    └── utils.js            # Utilitário cn() para classes Tailwind
```

### Banco de dados

```
Investment
  id        String  (cuid)
  name      String
  type      String
  createdAt DateTime
  entries   Entry[]

Entry
  id           String  (cuid)
  value        Float
  date         DateTime
  investmentId String  (FK → Investment)
  createdAt    DateTime
```

---

## Stack

| Camada     | Tecnologia                          |
|------------|-------------------------------------|
| Frontend   | React, Vite, React Query, Recharts  |
| Estilo     | Tailwind CSS, shadcn/ui, Lucide     |
| Backend    | Node.js, Fastify                    |
| ORM        | Prisma                              |
| Banco      | PostgreSQL (Supabase)               |

---

## Rodando localmente

### Pré-requisitos

- Node.js 18+
- Conta no [Supabase](https://supabase.com) com um projeto criado

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd app-finance
```

### 2. Configurar o backend

```bash
cd backend
npm install
```

Crie o arquivo `.env` com a connection string do Supabase:

```env
DATABASE_URL="postgresql://postgres:[SUA-SENHA]@db.[SEU-PROJETO].supabase.co:5432/postgres"
```

Rode as migrations para criar as tabelas no banco:

```bash
npm run db:migrate
```

Gere o Prisma Client:

```bash
npm run db:generate
```

Suba o servidor:

```bash
npm run dev
```

O backend estará disponível em `http://localhost:3000`.

### 3. Configurar o frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

O frontend estará disponível em `http://localhost:5173`.

> O Vite redireciona automaticamente as chamadas `/api` para `http://localhost:3000`, sem necessidade de configuração adicional.

### 4. Usando o app

1. Acesse `http://localhost:5173`
2. Preencha **Tipo**, **Nome** e **Valor** e clique em **Registrar**
3. O investimento aparece na lista — clique nele para ver o detalhe
4. Registre novos valores ao longo do tempo para ver o gráfico evoluir

### Scripts disponíveis

**Backend:**

| Comando              | Descrição                            |
|----------------------|--------------------------------------|
| `npm run dev`        | Sobe o servidor com hot reload       |
| `npm run start`      | Sobe o servidor em modo produção     |
| `npm run db:migrate` | Cria/aplica migrations no banco      |
| `npm run db:generate`| Gera o Prisma Client                 |
| `npm run db:studio`  | Abre o Prisma Studio (UI do banco)   |

**Frontend:**

| Comando         | Descrição                        |
|-----------------|----------------------------------|
| `npm run dev`   | Sobe o Vite em modo desenvolvimento |
| `npm run build` | Gera o build de produção         |
| `npm run preview` | Visualiza o build de produção  |
