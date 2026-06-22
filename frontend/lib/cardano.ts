import { Lucid } from 'lucid-cardano';
import { DAILY_STAKE_SCRIPT_ADDR, BLOCKFROST_PROJECT_ID } from '../constants/contracts';

export const getLucid = async () => {
  const lucid = new Lucid();
  // Using Blockfrost as the provider for UTXO fetching and submission
  lucid.selectProvider(
    await lucid.blockfrost.getProvider(BLOCKFROST_PROJECT_ID)
  );
  return lucid;
};

export const commitStake = async (amount: number, walletAddress: string) => {
  const lucid = await getLucid();
  
  // We assume the user is using a browser wallet that Lucid can integrate with
  // In MeshJS/Lucid hybrid setups, we often use the window provider
  lucid.selectWallet(window.cardano.nami); // Example for Nami; in practice, this should be dynamic

  const tx = await lucid.newTx();

  // Calculate deadline: current time + 24 hours (approximate slots)
  // For a real implementation, we would fetch the current slot from Blockfrost
  const currentSlot = 1000000; // Placeholder for actual current slot
  const deadline = currentSlot + 5000; 

  // Construct the Datum as expected by the Aiken validator: { owner: PaymentHash, deadline: Int }
  const datum = {
    owner: walletAddress,
    deadline: deadline,
  };

  tx.payToContract(DAILY_STAKE_SCRIPT_ADDR, {
    inlineDatum: datum,
    lovelace: amount * 1000000, // Convert ADA to Lovelace
  });

  const signedTx = await tx.complete();
  const txHash = await signedTx.submit();
  
  return txHash;
};

export const claimStake = async (walletAddress: string) => {
  const lucid = await getLucid();
  
  // Ensure the wallet is selected for signing
  lucid.selectWallet(window.cardano.nami); 

  // collectFromContract collects all UTXOs from the script address that can be unlocked
  // by the current wallet's signature, which satisfies our Aiken validator logic.
  const tx = await lucid.newTx();
  tx.collectFromContract(DAILY_STAKE_SCRIPT_ADDR, {
    redeemer: null, // Our redeemer is Void
  });

  const signedTx = await tx.complete();
  const txHash = await signedTx.submit();
  
  return txHash;
};
