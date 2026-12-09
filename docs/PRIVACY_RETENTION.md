# Data Retention & Deletion Policy (`kinlock-app`)

> Constrained by `docs/ARCHITECTURE_ESSENTIALS.md` §2: **No PII on-chain** or in the public registry; **non-custodial** browser-only claim links.

## 1. On-Chain Data (Stellar / Soroban)
- Only cryptographic commitments (`reference_hash`, `lock_id`, Stellar addresses, USDC amounts, timestamps) are written to Stellar.
- No names, emails, or personal identifiers are stored on-chain; on-chain hashes are immutable by design.

## 2. Browser-Only Storage (`localStorage`)
- **Claim Links (`kinlock.claimLinks.v1`)**: Encrypted at rest via WebCrypto (`lib/claim-links/at-rest.ts`) and automatically pruned after **90 days** (`MAX_SAVED_AGE_MS = 90 * 24 * 60 * 60 * 1000`). Never transmitted to any server.
- **Pending Submissions (`kinlock.pendingSubmissions.v1`)**: Browser-only recovery metadata cleared on confirmation or manual removal.
- **User Deletion**: Users can delete individual entries via `removeClaimLink` / UI delete action or wipe all local state via browser site-data clearing.

## 3. Indexer & Public Registry
- The indexer Postgres database mirrors only public on-chain events (zero PII) and can be dropped and rebuilt from chain at any time.
- The public payee registry (`kinlock-registry`) contains only institutional payee metadata verified by zero-PII CI checks.
