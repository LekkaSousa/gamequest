# 🕹️ Tutorial — Como Rodar o GameQuest Localmente

## Pré-requisitos

Antes de começar, instale:

| Ferramenta | Download | Verificar |
|------------|----------|-----------|
| Node.js 18+ | https://nodejs.org | `node -v` |
| npm | Incluso no Node | `npm -v` |
| Docker Desktop | https://docker.com/get-started | `docker -v` |
| Git | https://git-scm.com | `git --version` |

---

## Opção 1 — Rodar com Docker (Recomendado)

Esta é a forma mais simples. Sobe todos os 4 serviços com um comando.

```bash
# 1. Clone ou baixe o projeto
git clone https://github.com/SEU_USUARIO/gamequest.git
cd gamequest

# 2. Suba todos os serviços
docker-compose up --build

# Aguarde as mensagens:
# Auth Service running on port 3001
# Quest Service running on port 3002
# Ranking Service running on port 3003
# API Gateway running on port 3000
```

**Para rodar em segundo plano:**
```bash
docker-compose up --build -d
```

**Para parar:**
```bash
docker-compose down
```

**Para ver os logs:**
```bash
docker-compose logs -f
```

---

## Opção 2 — Rodar sem Docker (4 terminais)

Abra **4 terminais separados**.

### Terminal 1 — Auth Service
```bash
cd services/auth-service
npm install
npm start
# → Auth Service running on port 3001
```

### Terminal 2 — Quest Service
```bash
cd services/quest-service
npm install
npm start
# → Quest Service running on port 3002
```

### Terminal 3 — Ranking Service
```bash
cd services/ranking-service
npm install
npm start
# → Ranking Service running on port 3003
```

### Terminal 4 — API Gateway
```bash
cd services/api-gateway
npm install
npm start
# → API Gateway running on port 3000
```

---

## ✅ Verificar se está funcionando

```bash
# Testar saúde do sistema
curl http://localhost:3000/health

# Resposta esperada:
# {"status":"ok","service":"api-gateway","services":{...}}
```

Ou abra no navegador: http://localhost:3000/health

---

## 🧪 Rodando os Testes

### Testes unitários + BDD
```bash
# Auth Service
cd services/auth-service
npm install
npm test

# Quest Service
cd services/quest-service
npm install
npm test

# Ranking Service
cd services/ranking-service
npm install
npm test
```

### Ver cobertura de testes
```bash
npm test -- --coverage
```

---

## 🔌 Testando a API — Passo a Passo

Use **curl** no terminal ou importe no **Postman/Insomnia**.

### 1. Registrar um jogador
```bash
curl -X POST http://localhost:3000/api/auth/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"heroi123","email":"heroi@quest.com","password":"minhasenha"}'
```

### 2. Fazer login (guarde o token!)
```bash
curl -X POST http://localhost:3000/api/auth/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"heroi@quest.com","password":"minhasenha"}'

# Resposta:
# {"token":"eyJhbGci...","player":{"id":"...","username":"heroi123",...}}
```

### 3. Listar missões disponíveis
```bash
curl http://localhost:3000/api/quests/quests \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

### 4. Iniciar uma missão
```bash
# Use o id de uma missão retornada no passo 3
curl -X POST http://localhost:3000/api/quests/quests/start \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{"questId":"ID_DA_MISSAO"}'
```

### 5. Completar a missão
```bash
curl -X POST http://localhost:3000/api/quests/quests/complete \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{"questId":"ID_DA_MISSAO"}'
```

### 6. Ver ranking
```bash
curl http://localhost:3000/api/ranking/ranking \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

---

## 🐛 Solução de Problemas Comuns

| Problema | Solução |
|----------|---------|
| `Port 3000 already in use` | `lsof -i :3000` → `kill -9 PID` |
| `Cannot find module` | Rode `npm install` na pasta do serviço |
| `JWT token invalid` | Token expirou (24h) — faça login novamente |
| Docker não sobe | Verifique se Docker Desktop está aberto |
| `ECONNREFUSED` | Algum serviço não está rodando — verifique os terminais |

---

## 📬 Coleção Postman

Para importar no Postman, crie uma nova collection e adicione as requisições:

1. **Base URL**: `http://localhost:3000`
2. **Register**: `POST /api/auth/auth/register`
3. **Login**: `POST /api/auth/auth/login`
4. **Quests**: `GET /api/quests/quests`
5. **Start Quest**: `POST /api/quests/quests/start`
6. **Complete Quest**: `POST /api/quests/quests/complete`
7. **Ranking**: `GET /api/ranking/ranking`

Dica: No Postman, após o login salve o token em uma variável de ambiente `{{token}}` e use `Bearer {{token}}` nos headers.
