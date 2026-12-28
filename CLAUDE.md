# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

A Cardano dApp for a daily productivity tracker. Users lock ADA against a daily commitment (Daily Stakes), and spend PROD tokens to advance a dashboard theme (Customisation Fees). Target: Cardano Preprod testnet first, then Mainnet. See `PROJECT_GOALS.md` for the milestone checklist.

**Status: in progress.** The validators are placeholders (see below), and the transaction functions in `frontend/app/lib/cardano.ts` are not called from any UI component yet.

## Commands

### Frontend (run from `frontend/`)

```bash
npm install
npm run dev              # http://localhost:3000
npm run build            # next build; fetches the Inter font from Google, so needs network
npm run lint             # ESLint 9 flat config (eslint.config.mjs); passes
npx tsc --noEmit         # fails only in app/lib/cardano.ts: written against a Lucid API that lucid-cardano 0.10.11 (pinned in package-lock) does not provide
```

`tsconfig.json` has `incremental: true`, so a type-check writes `frontend/tsconfig.tsbuildinfo`. Delete it afterwards; it is not gitignored.

### Contracts (run from `contracts/`)

```bash
aiken build              # writes plutus.json (Aiken default); the frontend does not read it yet
```

Aiken is not installed in the dev environment, so the build is unverified. `aiken.toml` declares `aiken-lang/stdlib` v2.2.0, which the validators need for `aiken/collection/list` and `aiken/transaction`; that version was not checked against the registry.

### Tests

None exist. Check `frontend/package.json` scripts before assuming a test runner.

### Environment

```bash
cd frontend && cp .env.example .env.local
```

Variables are read in `frontend/app/constants/contracts.ts`: `NEXT_PUBLIC_BLOCKFROST_PROJECT_ID`, `NEXT_PUBLIC_NETWORK`, `NEXT_PUBLIC_DAILY_STAKE_SCRIPT_ADDR`, `NEXT_PUBLIC_CUSTOMIZATION_FEE_SCRIPT_ADDR`, `NEXT_PUBLIC_PROD_TOKEN_POLICY_ID`, `NEXT_PUBLIC_TREASURY_ADDRESS`. `NEXT_PUBLIC_*` values are bundled into client-side JavaScript, so the Blockfrost key is public; use a key with a domain/usage limit. Never commit `.env*` files.

## Architecture

### Contracts (`contracts/validators/`)

All three validators are stubs. Do not assume they enforce their documented rules.

- `daily_stakes.ak`: the datum holds `owner: PaymentHash` and `deadline: Int`. Intended rule: release if signed by the owner, or if the validity range is past the deadline. **Actual:** `is_after_deadline` returns `True`, so any spend is accepted.
- `customization_fees.ak`: the datum holds `theme_level`; the redeemer holds `new_theme_level`. Intended rule: 100 PROD to the treasury, and `new_theme_level == theme_level + 1`. **Actual:** `is_payment_valid` returns `True`, so the payment is never checked. The increment check is real.
- `minting_policy.ak`: intended to allow minting only when the owner's key hash signs. **Actual:** the owner hash is the placeholder string `"owner_public_key_placeholder"`, not a real hash.
- `policies/prod_token.ak` is empty.

Fix these before any mainnet work. Deployment addresses and policy ID come from env vars, not from the build output.

### Frontend (`frontend/app/`)

- **Wallet layer:** `@meshsdk/react` handles connect, disconnect and address. The provider chain is `layout.tsx` → `components/providers/MeshProviderWrapper.tsx` → `MeshProvider`. `app/providers.tsx` is unused.
- **Transaction layer:** `lib/cardano.ts` builds and submits transactions with `lucid-cardano` against Blockfrost. Each call creates a new Lucid instance. Its calls (`Lucid.new({projectId, baseUrl})`, `selectWallet`, `payToContract`, `collectFromContract`, `addRedeemer`, `submit`) do not match the installed 0.10.11 API, so this file does not compile; it has never been run.
- **Wallet handoff:** `cardano.ts` hardcodes `window.cardano.nami`, so transactions only work with Nami even though `WalletConnection` offers Lace, Eternl and Nami. Fixing this means passing the connected wallet's API into Lucid.
- **Network:** the Blockfrost `baseUrl` is hardcoded to Preprod. `NEXT_PUBLIC_NETWORK` only feeds Lucid's network argument, and `cardano.ts` passes it lowercase (`'preprod'`), which Lucid likely expects capitalised. Verify before relying on either.
- **Data encoding (likely broken):** datums and redeemers are passed as plain JS objects. Lucid needs Plutus Data encoding. `commitStake` also uses a bech32 address where the contract expects a `PaymentHash`, and a hardcoded slot (`1000000 + 5000`) for the deadline.
- **Dashboard (`page.tsx`):** shows the connected address only. It has no balance fetch, and the "daily quest" text is static.
- **`lib/utils.ts`:** `getSafeAddress` normalises `wallet.address`, which may be a function or a string.

### Conventions

- UI copy is Spanish (`page.tsx`, `WalletConnection.tsx`); comments in `utils.ts` are Spanish; other code is English. Keep new UI text in the language of the surrounding screen.
- The `.aider*` files are local tool history and are gitignored; ignore them.
