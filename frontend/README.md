# FerreiroShop
Loja RPG medieval. React + TypeScript + Vite + Tailwind + React Router + Lucide.

    npm install
    npm run dev      # http://localhost:5173
    npm run build

## Integração com FastAPI
1. Em `.env`: `VITE_API_URL=http://localhost:8000` e `VITE_USE_MOCK=false`.
2. Ajuste os caminhos em `src/services/http.ts` (`ENDPOINTS`).
3. Os tipos em `src/types/index.ts` são os contratos de dados esperados.
