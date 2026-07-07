# Arquitetura inicial do FIN-Control

## Camadas
- Backend: FastAPI + SQLAlchemy + Alembic
- Frontend: React + TypeScript + Vite + Tailwind
- Banco: PostgreSQL em container

## Fluxo principal
1. O usuário entra com PIN local.
2. O backend valida o PIN com hash bcrypt.
3. O frontend consome a API REST para contas, transações, categorias e orçamentos.
4. O banco armazena os dados financeiros e os registros de auditoria.
