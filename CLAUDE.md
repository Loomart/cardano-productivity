# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Build & Lint (Frontend)

```bash
# Install dependencies
cd frontend && npm install

# Development server
cd frontend && npm run dev

# Build for production
cd frontend && npm run build

# Lint
cd frontend && npm run lint
```

### Build Contracts (Aiken)

```bash
# Build all contracts
cd contracts
aiken build

# The aiken build command generates JSON blueprints in the plutus directory.
# These contain the script hashes and structure needed by the frontend.
```

### Test

There are no test files currently in the repository. To run tests if added in the future, check the package.json scripts.

### Environment

```bash
# Copy .env.example to .env.local and fill in the values
cd frontend
cp .env.example .env.local

# Required environment variables (see .env.example):
# - NEXT_PUBLIC_BLOCKFROST_PROJECT_ID: Your Blockfrost API project ID
# - NEXT_PUBLIC_NETWORK: preprod (testnet) or mainnet
# - NEXT_PUBLIC_DAILY_STAKE_SCRIPT_ADDR: Address of the daily stakes validator
# - NEXT_PUBLIC_CUSTOMIZATION_FEE_SCRIPT_ADDR: Address of the customization fees validator
# - NEXT_PUBLIC_PROD_TOKEN_POLICY_ID: Policy ID of the PROD token
# - NEXT_PUBLIC_TREASURY_ADDRESS: Treasury wallet address
```

## High-Level Architecture

This is a Cardano decentralized application (DApp) with two main components:

### Smart Contracts (Aiken)

**Contracts in `contracts/validators/`:**

- **`minting_policy.ak`**: PROD token minting policy. Only allows minting if the transaction is signed by the owner's public key hash. Uses `extra_signatories` from the transaction to verify the signer.

- **`daily_stakes.ak`**: Validator for locking ADA/tokens with a time-lock. The datum tracks `owner` (PaymentHash) and `deadline` (Int). Funds can be released if:
  1. The transaction is signed by the owner (`extra_signatories`), OR
  2. The validity range's lower bound is after the deadline (time-lock expired)
  
  Redeemer is `Void` — release relies on signatories or validity ranges.

- **`customization_fees.ak`**: Validator for paying 100 PROD tokens to upgrade the dashboard theme. The datum tracks `theme_level` (Int). A state update is only allowed if:
  1. A payment of exactly 100 PROD tokens is made to the treasury output, AND
  2. The new theme level is exactly `old_theme_level + 1`

**Policies in `contracts/policies/`:**
- `prod_token.ak`: Empty policy file for the PROD token

### Frontend (Next.js + MeshJS)

**Structure in `frontend/app/`:**

- **`providers.tsx`**: Wraps app in `@meshsdk/react`'s `MeshProvider` for wallet connectivity
- **`WalletConnection.tsx`**: Connect/ disconnect button supporting Lace, Eternl, and Nami wallets. Uses `getSafeAddress` utility to handle both function-based and string-based address formats.
- **`page.tsx`**: Dashboard page displaying wallet status and daily quest status
- **`layout.tsx`**: Root layout with `Inter` font and `MeshProviderWrapper`
- **`globals.css`**: Tailwind CSS base styles with light/dark mode support

**Key utilities in `frontend/app/lib/`:**

- **`cardano.ts`**: Core blockchain interaction using `lucid-cardano`:
  - `getLucid()`: Initializes Lucid with Blockfrost provider and selected network
  - `commitStake(amount, walletAddress)`: Locks ADA/tokens to the daily stakes contract
  - `claimStake(walletAddress)`: Claims released funds (if time-lock expired or signed by owner)
  - `payCustomizationFee(currentThemeLevel, walletAddress)`: Pays 100 PROD tokens to upgrade theme

- **`utils.ts`**: `getSafeAddress(wallet)` — shields the app from address format changes between MeshJS versions

**State management:**
- Wallet connection state is managed per-component using React `useState` and `@meshsdk/react`'s `useWallet` hook
- Contract addresses and configuration are read from environment variables (`next/constants/contracts.ts`)

### Data Flow

1. User connects wallet via `WalletConnection` component
2. Dashboard displays connected address and ADA balance (fetched via Lucid/Blockfrost)
3. User clicks "Commit Stake" → `commitStake()` in `cardano.ts` sends ADA to the daily stakes validator
4. User clicks "Claim" → `claimStake()` releases funds if conditions are met
5. User pays 100 PROD tokens → `payCustomizationFee()` updates the theme level on the customization fees contract

## Project Structure

```
contracts/
  aiken.toml              # Aiken project configuration
  validators/
    minting_policy.ak   # PROD token minting policy
    daily_stakes.ak     # Time-locked staking validator
    customization_fees.ak # PROD token fee validator
  policies/
    prod_token.ak       # PROD token policy (empty placeholder)

frontend/
  app/
    layout.tsx          # Root layout with MeshProvider
    page.tsx           # Dashboard page
    providers.tsx      # MeshProvider wrapper
    components/        # UI components (WalletConnection)
    lib/               # Blockchain utilities (cardano.ts, utils.ts)
    constants/         # Contract addresses and configs (contracts.ts)
    globals.css        # Tailwind base styles
  package.json          # Frontend dependencies (Next.js, MeshSDK, Lucid, Tailwind)
  tailwind.config.js    # Tailwind CSS configuration
  postcss.config.js     # PostCSS configuration
  .env.example          # Environment variable templates
```

## Development Notes

- The frontend uses Next.js 13+ app router (`/app` directory)
- Wallet connection supports Lace, Eternl, and Nami via `@meshsdk/react`
- All blockchain interactions go through `lucid-cardano` with Blockfrost as the API provider
- Contracts must be built with `aiken build` before deployment; the generated blueprints are referenced by the frontend
- Environment variables in `.env.local` must be configured with valid Blockfrost project ID and contract addresses after deployment
- The project targets Cardano Preprod for testing, with deployment to Mainnet as the final goal