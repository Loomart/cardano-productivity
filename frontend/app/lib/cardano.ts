import { Lucid } from 'lucid-cardano';
import { DAILY_STAKE_SCRIPT_ADDR, CUSTOMIZATION_FEE_SCRIPT_ADDR, BLOCKFROST_PROJECT_ID, TREASURY_ADDRESS, PROD_TOKEN_POLICY_ID, NETWORK } from '../constants/contracts';

export const getLucid = async () => {
  const lucid = new Lucid();
  
  // Configure the network (Preprod by default via constants)
  lucid.selectNetwork(NETWORK as any);

  // Using Blockfrost as the provider for UTXO fetching and submission
  try {
    lucid.selectProvider(
      await lucid.blockfrost.getProvider(BLOCKFROST_PROJECT_ID)
    );
  } catch (error) {
    throw new Error(`Failed to initialise Blockfrost provider: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
  
  return lucid;
};

export const commitStake = async (amount: number, walletAddress: string) => {
  try {
    const lucid = await getLucid();
    lucid.selectWallet(window.cardano.nami); 

    const tx = await lucid.newTx();

    // In a real scenario, fetch current slot from Blockfrost
    const currentSlot = 1000000; 
    const deadline = currentSlot + 5000; 

    const datum = {
      owner: walletAddress,
      deadline: deadline,
    };

    tx.payToContract(DAILY_STAKE_SCRIPT_ADDR, {
      inlineDatum: datum,
      lovelace: amount * 1000000,
    });

    const signedTx = await tx.complete();
    const txHash = await signedTx.submit();
    return txHash;
  } catch (error) {
    console.error('Transaction failed in commitStake:', error);
    throw new Error(`Commit Stake failed: ${error instanceof Error ? error.message : 'Check your wallet and balance'}`);
  }
};

export const claimStake = async (walletAddress: string) => {
  try {
    const lucid = await getLucid();
    lucid.selectWallet(window.cardano.nami); 

    const tx = await lucid.newTx();
    tx.collectFromContract(DAILY_STAKE_SCRIPT_ADDR, {
      redeemer: null, 
    });

    const signedTx = await tx.complete();
    const txHash = await signedTx.submit();
    return txHash;
  } catch (error) {
    console.error('Transaction failed in claimStake:', error);
    throw new Error(`Claim Stake failed: ${error instanceof Error ? error.message : 'Ensure funds are locked or time-lock has expired'}`);
  }
};

export const payCustomizationFee = async (currentThemeLevel: number, walletAddress: string) => {
  try {
    const lucid = await getLucid();
    lucid.selectWallet(window.cardano.nami);

    const tx = await lucid.newTx();

    tx.payToAddress(TREASURY_ADDRESS, {
      asset: {
        [PROD_TOKEN_POLICY_ID]: 100,
      },
    });

    tx.payToContract(CUSTOMIZATION_FEE_SCRIPT_ADDR, {
      inlineDatum: {
        theme_level: currentThemeLevel + 1,
      },
      lovelace: 2000000,
    });

    tx.addRedeemer(CUSTOMIZATION_FEE_SCRIPT_ADDR, {
      new_theme_level: currentThemeLevel + 1,
    });

    const signedTx = await tx.complete();
    const txHash = await signedTx.submit();
    return txHash;
  } catch (error) {
    console.error('Transaction failed in payCustomizationFee:', error);
    throw new Error(`Customisation failed: ${error instanceof Error ? error.message : 'Ensure you have enough PROD tokens'}`);
  }
};
