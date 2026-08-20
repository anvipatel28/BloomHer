# BloomHer

AI-assisted maternal mental-health screening, monitoring, and early-support platform for pregnancy and the months after childbirth.

BloomHer is **not a diagnostic tool**. It does not decide whether a mother has depression, anxiety, or any other condition, and it does not replace doctors, therapists, psychologists, psychiatrists, nurses, or ASHA workers.

## Repository layout

```
frontend/              React + TypeScript + Vite app (this stage)
backend/               Future API
services/ai/           Future AI assistance
services/screening/    Future screening engine
services/rag/          Future knowledge base
```

This stage implements the **frontend foundation only**: public pages, three role workspaces, mock sign-in, and demo data. There is no admin dashboard.

## Roles

- Mother
- ASHA worker
- Healthcare professional

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Production build:

```bash
cd frontend
npm run build
```
