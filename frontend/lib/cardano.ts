import { Lucid } from 'lucid-cardano';
import { DAILY_STAKE_SCRIPT_ADDR, CUSTOMIZATION_FEE_SCRIPT_ADDR, BLOCKFROST_PROJECT_ID, TREASURY_ADDRESS, PROD_TOKEN_POLICY_ID } from '../constants/contracts';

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
  lucid.selectWallet(window.cardano.nami); 

  const tx = await lucid.newTx();

  const currentSlot = 1000000; // Placeholder for actual current slot
  const deadline = currentSlot + 5000; 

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
  
  lucid.selectWallet(window.cardano.nami); 

  const tx = await lucid.newTx();
  tx.collectFromContract(DAILY_STAKE_SCRIPT_ADDR, {
    redeemer: null, 
  });

  const signedTx = await tx.complete();
  const txHash = await signedTx.submit();
  
  return txHash;
};

export const payCustomizationFee = async (currentThemeLevel: number, walletAddress: string) => {
  const lucid = await getLucid();
  lucid.selectWallet(window.cardano.nami);

  const tx = await lucid.newTx();

  // 1. Pay the fee in PROD tokens to the treasury
  tx.payToAddress(TREASURY_ADDRESS, {
    asset: {
      [PROD_TOKEN_POLICY_ID]: 100, // Required fee of 100 PROD
    },
  });

  // 2. Update the state on-chain by spending the script UTXO and creating a new one with updated datum
  // In a real scenario, we would find the specific UTXO at CUSTOMIZATION_FEE_SCRIPT_ADDR first.
  tx.payToContract(CUSTOMIZATION_FEE_SCRIPT_ADDR, {
    inlineDatum: {
      theme_level: currentThemeLevel + 1,
    },
    lovelace: 2000000, // Minimum ADA for script UTXO
  });

  // The redeemer tells the validator what the new level is
  tx.addRedeemer(CUSTOMIZATION_FEE_SCRIPT_ADDR, {
    new_theme_level: currentThemeLevel + 1,
  });

  const signedTx = await tx.complete();
  const txHash = await signedTx.submit();
  
  return txHash;
};
