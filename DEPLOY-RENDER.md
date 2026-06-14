# 🌐 Tutorial — Deploy no Render.com

O Render tem plano gratuito que permite hospedar até 4 serviços web.

---

## Pré-requisitos

1. Conta no **GitHub**: https://github.com
2. Conta no **Render**: https://render.com (use "Sign up with GitHub")
3. Código no GitHub (veja seção abaixo)

---

## Parte 1 — Subir o código no GitHub

### 1.1 Criar repositório no GitHub

1. Acesse https://github.com/new
2. Nome: `gamequest`
3. Visibilidade: **Public**
4. Clique em **Create repository**

### 1.2 Fazer o primeiro push

```bash
# Na pasta raiz do projeto (gamequest/)
git init
git add .
git commit -m "feat: initial commit - GameQuest microservices"

# Substitua SEU_USUARIO pelo seu username do GitHub
git remote add origin https://github.com/SEU_USUARIO/gamequest.git
git branch -M main
git push -u origin main
```

### 1.3 Verificar

Acesse `https://github.com/SEU_USUARIO/gamequest` e veja os arquivos.

---

## Parte 2 — Deploy no Render

O Render não suporta Docker Compose diretamente no plano gratuito.
Vamos criar **4 Web Services** separados.

### 2.1 Criar o Auth Service

1. Acesse https://dashboard.render.com
2. Clique em **"New +"** → **"Web Service"**
3. Conecte ao GitHub e selecione o repositório `gamequest`
4. Configure:
   - **Name**: `gamequest-auth`
   - **Root Directory**: `services/auth-service`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node src/server.js`
5. Em **Environment Variables**, adicione:
   - `JWT_SECRET` = `gamequest-super-secret-key-2024`
   - `NODE_ENV` = `production`
6. Clique em **"Create Web Service"**
7. Aguarde o deploy. Copie a URL gerada (ex: `https://gamequest-auth.onrender.com`)

---

### 2.2 Criar o Quest Service

1. **New +** → **Web Service**
2. Configure:
   - **Name**: `gamequest-quest`
   - **Root Directory**: `services/quest-service`
   - **Build Command**: `npm install`
   - **Start Command**: `node src/server.js`
3. Environment Variables:
   - `JWT_SECRET` = `gamequest-super-secret-key-2024`
4. Clique em **"Create Web Service"**
5. Copie a URL (ex: `https://gamequest-quest.onrender.com`)

---

### 2.3 Criar o Ranking Service

1. **New +** → **Web Service**
2. Configure:
   - **Name**: `gamequest-ranking`
   - **Root Directory**: `services/ranking-service`
   - **Build Command**: `npm install`
   - **Start Command**: `node src/server.js`
3. Environment Variables:
   - `JWT_SECRET` = `gamequest-super-secret-key-2024`
4. Clique em **"Create Web Service"**
5. Copie a URL (ex: `https://gamequest-ranking.onrender.com`)

---

### 2.4 Criar o API Gateway

1. **New +** → **Web Service**
2. Configure:
   - **Name**: `gamequest-gateway`
   - **Root Directory**: `services/api-gateway`
   - **Build Command**: `npm install`
   - **Start Command**: `node src/server.js`
3. Environment Variables (use as URLs dos serviços criados acima):
   - `JWT_SECRET` = `gamequest-super-secret-key-2024`
   - `AUTH_SERVICE_URL` = `https://gamequest-auth.onrender.com`
   - `QUEST_SERVICE_URL` = `https://gamequest-quest.onrender.com`
   - `RANKING_SERVICE_URL` = `https://gamequest-ranking.onrender.com`
4. Clique em **"Create Web Service"**
5. Copie a URL do gateway — este é o link público do sistema!

---

## Parte 3 — Testar o deploy

Substitua `SUA-URL` pela URL do seu API Gateway:

```bash
# Verificar saúde
curl https://SUA-URL.onrender.com/health

# Registrar jogador
curl -X POST https://SUA-URL.onrender.com/api/auth/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"guerreiro","email":"g@quest.com","password":"123456"}'

# Login
curl -X POST https://SUA-URL.onrender.com/api/auth/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"g@quest.com","password":"123456"}'
```

---

## ⚠️ Observações Importantes sobre o Render (Plano Gratuito)

| Comportamento | Explicação |
|---------------|------------|
| **Cold start** | O serviço "dorme" após 15min sem uso. A primeira requisição pode demorar 30-60s |
| **Dados** | Os dados são in-memory, então resetam quando o serviço reinicia |
| **Logs** | Disponíveis em Dashboard → seu serviço → Logs |
| **Deploy automático** | A cada `git push`, o Render faz deploy automático |

---

## 🔄 Como atualizar o código no servidor

```bash
# Faça suas alterações locais, depois:
git add .
git commit -m "fix: minha correção"
git push origin main

# O Render detecta automaticamente e faz novo deploy!
```

---

## 📋 Resumo das URLs após o deploy

| Serviço | URL |
|---------|-----|
| API Gateway (link principal) | `https://gamequest-gateway.onrender.com` |
| Auth Service | `https://gamequest-auth.onrender.com` |
| Quest Service | `https://gamequest-quest.onrender.com` |
| Ranking Service | `https://gamequest-ranking.onrender.com` |

**O link que você entrega na avaliação é o do API Gateway!**
