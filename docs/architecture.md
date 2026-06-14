# 📐 Decisões de Arquitetura — GameQuest

## Justificativas Técnicas

### Por que Microsserviços?

O sistema é dividido em 4 microsserviços com responsabilidades bem delimitadas:

- **Escalabilidade independente**: o serviço de ranking pode ser escalado separadamente do auth
- **Isolamento de falhas**: se o ranking cair, autenticação e missões continuam funcionando
- **Deploy independente**: cada serviço tem seu próprio ciclo de vida
- **Tecnologia por domínio**: cada serviço pode usar banco de dados diferente no futuro

### Por que Arquitetura Limpa?

Seguimos as camadas de Robert C. Martin:

```
Entities → Use Cases → Interface Adapters → Frameworks & Drivers
```

**Benefício principal**: a lógica de negócio (entidades e use cases) não depende de Express, bancos de dados ou qualquer framework. Se trocarmos Express por Fastify, ou in-memory por MongoDB, o domínio não muda.

### Por que in-memory ao invés de banco de dados?

Para o ambiente acadêmico e deploy no Render (plano gratuito), o banco in-memory:
- Elimina dependências externas (sem PostgreSQL ou MongoDB para configurar)
- Facilita os testes (cada instância começa limpa)
- Simplifica o deploy

**Para produção real**, substituiria `InMemoryPlayerRepository` por `MongoPlayerRepository` ou `PostgresPlayerRepository` sem alterar nenhum use case (Liskov Substitution + Dependency Inversion).

### Por que API Gateway?

O gateway centraliza:
- **Rate Limiting**: protege os serviços de abuso
- **CORS**: configurado em um único ponto
- **Roteamento**: clientes conhecem apenas uma URL
- **Proxy reverso**: serviços internos ficam ocultos

### Design Patterns — Justificativas

| Pattern | Onde | Por quê |
|---------|------|---------|
| **Factory Method** | `Player.create()` | Centraliza validação e criação, escondendo complexidade do bcrypt |
| **Strategy** | `REWARD_STRATEGIES` em Quest | Permite adicionar novos tipos de missão sem modificar o cálculo |
| **Repository** | `IPlayerRepository` | Desacopla domínio do storage; facilita trocar banco sem mudar use cases |
| **Proxy** | API Gateway | Roteamento e cross-cutting concerns sem modificar os serviços |
| **Middleware** | `authMiddleware` | Chain of Responsibility para validação JWT em todas as rotas protegidas |
| **Dependency Injection** | `server.js` de cada serviço | Inversão de controle, testabilidade, substituição de implementações |

### TDD — Ciclo Red-Green-Refactor

Aplicado especialmente em:
1. `Player.test.js` — validações de entidade escritas antes da implementação
2. `RegisterPlayerUseCase.test.js` — casos de erro definidos antes do use case
3. `Quest.test.js` — cálculo de XP por Strategy testado antes da implementação

### BDD — Linguagem Ubíqua

Cenários escritos em Given/When/Then documentam o comportamento esperado do sistema da perspectiva do usuário, servindo como documentação viva e testes de integração.
