# 🎮 GameQuest — Sistema de Missões e Ranking para Jogadores

> Plataforma de missões gamificadas construída com Microsserviços, Arquitetura Limpa, SOLID, Design Patterns, TDD e BDD.

---

## 📋 Descrição do Problema

Jogadores de RPGs e plataformas de jogos carecem de um sistema centralizado que:
- Gerencie **cadastro e autenticação** de jogadores
- Permita **aceitar e completar missões** com recompensas em XP
- Exiba um **ranking em tempo real** baseado no desempenho

**GameQuest** resolve isso com uma API REST dividida em microsserviços independentes, cada um com responsabilidade única.

---

## 🏗️ Arquitetura — Microsserviços

```
                        ┌─────────────────┐
                        │   API Gateway   │  :3000
                        │  (Proxy/CORS/   │
                        │  Rate Limiting) │
                        └────────┬────────┘
               ┌─────────────────┼─────────────────┐
               ▼                 ▼                 ▼
     ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
     │ Auth Service │  │Quest Service │  │Ranking Svc   │
     │    :3001     │  │    :3002     │  │    :3003     │
     │              │  │              │  │              │
     │ - Register   │  │ - List       │  │ - Top 10     │
     │ - Login      │  │ - Start      │  │ - Update     │
     │ - Profile    │  │ - Complete   │  │   Score      │
     │ - Validate   │  │ - My Quests  │  │              │
     └──────────────┘  └──────────────┘  └──────────────┘
```

### Microsserviços
| Serviço | Porta | Responsabilidade |
|---------|-------|-----------------|
| **API Gateway** | 3000 | Roteamento, Rate Limiting, CORS |
| **Auth Service** | 3001 | Registro, Login, JWT |
| **Quest Service** | 3002 | Missões, Progresso |
| **Ranking Service** | 3003 | Leaderboard, XP |

---

## 🧅 Arquitetura Limpa (Clean Architecture)

Cada microsserviço segue as camadas:

```
src/
├── domain/                   ← Regras de negócio puras
│   ├── entities/             ← Entidades (Player, Quest, etc.)
│   ├── repositories/         ← Interfaces (contratos)
│   └── use-cases/            ← Casos de uso (lógica da aplicação)
├── infrastructure/           ← Detalhes de implementação
│   └── database/             ← Repositórios concretos (in-memory)
├── application/              ← Adaptadores
│   ├── controllers/          ← HTTP Controllers
│   └── middleware/           ← Auth, Rate Limit
└── tests/
    ├── unit/                 ← Testes unitários (TDD)
    └── bdd/                  ← Cenários de comportamento (BDD)
```

---

## ✅ Princípios SOLID

| Princípio | Onde é aplicado |
|-----------|----------------|
| **S** – Single Responsibility | Cada Use Case faz UMA coisa: `RegisterPlayerUseCase`, `LoginPlayerUseCase`, `CompleteQuestUseCase` |
| **O** – Open/Closed | `AuthController` é extensível via injeção sem modificar o código existente |
| **L** – Liskov Substitution | `InMemoryPlayerRepository` pode ser substituído por `MongoPlayerRepository` sem quebrar o sistema |
| **I** – Interface Segregation | `IPlayerRepository` define apenas o contrato necessário para Player |
| **D** – Dependency Inversion | Use Cases recebem repositórios via injeção de dependência no `server.js` |

---

## 🎨 Design Patterns Aplicados

### 1. Factory Method
```js
// Player.js
static async create({ username, email, password }) {
  // valida, faz hash, cria instância
  return new Player({ username, email, passwordHash });
}
```

### 2. Strategy Pattern
```js
// Quest.js — Estratégia de recompensa por tipo de missão
const REWARD_STRATEGIES = {
  KILL:    (base) => base * 1.5,
  EXPLORE: (base) => base * 1.0,
  CRAFT:   (base) => base * 1.2,
  STORY:   (base) => base * 2.0,
};
```

### 3. Repository Pattern
```js
// Abstração via interface
class IPlayerRepository {
  async findById(id) { throw new Error('Not implemented'); }
  async save(player) { throw new Error('Not implemented'); }
}
// Implementação concreta substituível
class InMemoryPlayerRepository extends IPlayerRepository { ... }
```

### 4. Proxy Pattern
```js
// API Gateway — Proxy reverso para os serviços internos
app.use('/api/auth', createProxyMiddleware({ target: AUTH_URL }));
app.use('/api/quests', createProxyMiddleware({ target: QUEST_URL }));
```

### 5. Middleware (Chain of Responsibility)
```js
// authMiddleware.js — Intercepta e valida JWT antes das rotas
const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  req.player = jwt.verify(token, JWT_SECRET);
  next();
};
```

### 6. Dependency Injection (IoC Container manual)
```js
// server.js — Composição das dependências
const playerRepository = new InMemoryPlayerRepository();
const registerUseCase = new RegisterPlayerUseCase(playerRepository);
const authController = new AuthController(registerUseCase, loginUseCase, getProfileUseCase);
```

---

## 🧹 Clean Code — Evidências

- **Nomes descritivos**: `RegisterPlayerUseCase`, `calculateXpReward`, `verifyPassword`
- **Funções pequenas e focadas**: cada método faz uma coisa
- **Sem magic numbers**: constantes nomeadas (`WINDOW_MS`, `MAX_REQUESTS`, `JWT_SECRET`)
- **Tratamento de erros consistente**: mensagens claras em todos os casos
- **Separação de responsabilidades**: nenhuma lógica de negócio nos controllers

---

## 🧪 TDD — Testes Unitários

Testes escritos **antes** da implementação, guiando o design:

```bash
# Rodar todos os testes
cd services/auth-service && npm test
cd services/quest-service && npm test
cd services/ranking-service && npm test
```

Cobertura mínima esperada: **80%**

---

## 🥒 BDD — Cenários de Comportamento

Escritos no estilo **Given / When / Then**:

```
Cenário: Jogador se registra com dados válidos
  Dado  username, email e password válidos
  Quando POST /auth/register
  Então retorna 201 com dados do jogador

Cenário: Jogador completa uma missão
  Dado  uma missão em andamento
  Quando POST /quests/complete
  Então recebe XP e status COMPLETED
```

---

## 🐳 Docker — Configuração

```bash
# Subir todos os serviços
docker-compose up --build

# Verificar saúde dos serviços
curl http://localhost:3000/health
curl http://localhost:3001/health
curl http://localhost:3002/health
curl http://localhost:3003/health
```

---

## 🚀 Como Rodar Localmente

Veja o arquivo **TUTORIAL.md** para instruções completas.

---

## 🌐 Deploy no Render

Veja o arquivo **DEPLOY-RENDER.md** para o passo a passo completo.

---

## 📡 Endpoints da API

### Auth Service
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/auth/auth/register` | Registrar jogador |
| POST | `/api/auth/auth/login` | Login (retorna JWT) |
| GET  | `/api/auth/auth/profile` | Perfil do jogador |

### Quest Service
| Método | Rota | Descrição |
|--------|------|-----------|
| GET  | `/api/quests/quests` | Listar missões |
| POST | `/api/quests/quests/start` | Iniciar missão |
| POST | `/api/quests/quests/complete` | Completar missão |
| GET  | `/api/quests/quests/my` | Minhas missões |

### Ranking Service
| Método | Rota | Descrição |
|--------|------|-----------|
| GET  | `/api/ranking/ranking` | Top 10 jogadores |

---

## 🛠️ Tecnologias

- **Runtime**: Node.js 18
- **Framework**: Express.js
- **Auth**: JWT (jsonwebtoken)
- **Segurança**: bcryptjs
- **Testes**: Jest + Supertest
- **Container**: Docker + Docker Compose
- **Deploy**: Render.com

---

## 📁 Estrutura Completa do Projeto

```
gamequest/
├── docker-compose.yml
├── .env.example
├── README.md
├── TUTORIAL.md
├── DEPLOY-RENDER.md
├── docs/
│   └── architecture.md
└── services/
    ├── api-gateway/
    ├── auth-service/
    ├── quest-service/
    └── ranking-service/
```
