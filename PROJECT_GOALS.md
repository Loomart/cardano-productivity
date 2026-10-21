# PROJECT: CARDANO DAILY PRODUCTIVITY DAPP

**Status:** IN PROGRESS  
**Target Network:** Cardano Preprod (Testing) → Mainnet

---

## GOAL 1: NATIVE TOKEN CREATION

- [ ] Define Token Name and Policy ID logic.
- [ ] Create a minting script to generate the native token.
- [ ] Mint the initial supply of tokens to the owner's wallet.
- [ ] Verify that tokens are visible in the wallet (via Explorer).

---

## GOAL 2: SMART CONTRACT DEVELOPMENT (AIKEN)

- [ ] Set up Aiken development environment.
- [ ] Write a Validator script for **Daily Stakes**:
  - [ ] User locks ADA/Tokens to commit to a task.
  - [ ] Funds can be released only if specific conditions are met (e.g., time elapsed or signed proof).
- [ ] Write a Validator script for **Customization Fee**:
  - [ ] Logic to accept a payment of Native Tokens in exchange for a state change.
- [ ] Compile Aiken scripts into Plutus Core (JSON blueprints).

---

## GOAL 3: FRONTEND INFRASTRUCTURE

- [ ] Initialize Next.js project with Tailwind CSS.
- [ ] Install and configure MeshJS or Lucid for Cardano blockchain interaction.
- [ ] Implement Wallet Connection logic:
  - [ ] Connect button.
  - [ ] Disconnect button.
  - [ ] Support Lace wallet.
  - [ ] Support Eternl wallet.
  - [ ] Support Nami wallet.
- [ ] Create a dashboard UI to display:
  - [ ] User's ADA balance.
  - [ ] User's Native Token balance.
  - [ ] Current Daily Quest status.

---

## GOAL 4: INTEGRATION & FUNCTIONALITY

- [ ] Build the **Commit** function:
  - [ ] Frontend allows user to send assets to the Aiken smart contract.
- [ ] Build the **Claim/Release** function:
  - [ ] Frontend triggers the validator to return funds based on rules.
- [ ] Build the **Customization** function:
  - [ ] User pays Native Tokens → UI updates visually (theme change / goal reset).
- [ ] Integrate a Cardano API (e.g., Blockfrost) to fetch:
  - [ ] Real-time wallet data.
  - [ ] Transaction history.

---

## GOAL 5: TESTING & FINALIZATION

- [ ] Deploy all components to the Preprod Testnet.
- [ ] Perform End-to-End testing:
  - [ ] Mint → Stake → Complete → Claim.
- [ ] Audit smart contract code for vulnerabilities:
  - [ ] Double spending.
  - [ ] Locked funds.
- [ ] Final cleanup of UI/UX.
- [ ] Finalize documentation.

---

# COMPLETION CRITERIA

The project is only considered complete when **every checkbox above is marked as `[x]`** and the application is fully functional on the Cardano Preprod test network.