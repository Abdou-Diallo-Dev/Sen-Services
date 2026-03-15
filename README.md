# Sen'Services Monorepo

Plateforme de marketplace de services à domicile au Sénégal.

## Structure

- `apps/web`: app client (Next.js 14)
- `apps/admin`: dashboard admin (Next.js 14)
- `apps/provider`: dashboard prestataire (Next.js 14)
- `packages/ui`: composants UI partagés
- `packages/database`: Prisma schema + accès DB
- `packages/auth`: JWT + OTP téléphone
- `packages/api`: API REST NestJS

## Démarrage rapide

```bash
pnpm install
pnpm --filter @senservices/database prisma:generate
pnpm dev:web
pnpm dev:api
```

## Roadmap

1. MVP réservation + auth + notation
2. Paiements Wave / Orange Money
3. Géolocalisation Google Maps
4. Chat temps réel Socket.io
5. Applications mobiles
