export const DAILY_STAKE_SCRIPT_ADDR = process.env.NEXT_PUBLIC_DAILY_STAKE_SCRIPT_ADDR || 'addr_test1_daily_stake_placeholder';
export const CUSTOMIZATION_FEE_SCRIPT_ADDR = process.env.NEXT_PUBLIC_CUSTOMIZATION_FEE_SCRIPT_ADDR || 'addr_test1_customization_fee_placeholder';

// This would be the JSON output from 'aiken build'
export const DAILY_STAKE_BLUEPRINT = {
  validator: {
    script: '2a63...placeholder...', 
    theory: 'Daily Stakes Validator',
    arguments: [],
  },
};

export const PROD_TOKEN_POLICY_ID = process.env.NEXT_PUBLIC_PROD_TOKEN_POLICY_ID || 'policy_id_prod_placeholder';
export const TREASURY_ADDRESS = process.env.NEXT_PUBLIC_TREASURY_ADDRESS || 'addr_test1_treasury_placeholder';
export const BLOCKFROST_PROJECT_ID = process.env.NEXT_PUBLIC_BLOCKFROST_PROJECT_ID || 'your_blockfrost_project_id';
export const NETWORK = process.env.NEXT_PUBLIC_NETWORK || 'preprod';
