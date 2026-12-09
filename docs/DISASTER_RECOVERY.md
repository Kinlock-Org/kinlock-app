# Kinlock Disaster Recovery Runbook

> Constrained by `docs/ARCHITECTURE_ESSENTIALS.md` §2: **Chain is truth.** Postgres is for lists. **Money-moving pages read chain state**, not the DB. **Non-custodial** with **no privileged path to locked funds**.

## 1. PostgreSQL Database Restore
1. Confirm incident scope via `/health` (DB connectivity + indexer lag).
2. Stop write traffic to `services/indexer` while leaving `kinlock-app` online (claim & refund pages read Stellar/Soroban RPC directly).
3. Restore the latest verified `pg_dump` snapshot into a clean Postgres database and run Drizzle migrations (`pnpm --filter @kinlock/sdk db:migrate`).
4. Verify schema parity and restart `services/indexer`.

## 2. Indexer Rebuild From Chain
Because **chain is truth** and Postgres only stores derived list views, the entire DB can be rebuilt from scratch:
1. Provision an empty Postgres database and apply Drizzle migrations.
2. Set `INDEXER_START_LEDGER` to the contract deployment ledger from `deployments/` in `kinlock-contracts`.
3. Configure both primary and fallback Stellar RPC endpoints (`AGENTS.md` / `ARCHITECTURE_ESSENTIALS.md` §4).
4. Start `services/indexer` and monitor `/health` until `indexer_lag_ledgers == 0`.

## 3. Web App (`kinlock-app`) Rollback
1. Identify the last known-good commit/image tag.
2. Redeploy the previous Next.js build artifact with unchanged CSP/security headers (`AGENTS.md` §8.3, no third-party scripts on `/claim/*`).
3. Verify `/health`, `/claim/*` CSP headers, and direct RPC lock lookup against testnet/mainnet.

## 4. Contract Redeploy Decision Points (`kinlock-contracts`)
- **Non-custodial invariant**: Admin/attesters/pause **cannot** move or redirect existing locks.
- **When NOT to redeploy**: UI bugs, indexer corruption, or RPC outages (recover via Sections 1–3).
- **When to deploy a new contract**: Critical vulnerability in new lock creation. Existing locks remain claimable/refundable on the old contract; publish the new contract ID in `deployments/`, regenerate TS bindings (`scripts/gen-bindings.sh`), update `@kinlock/sdk` and `kinlock-app`, and keep read/claim support for legacy locks until expiry.
