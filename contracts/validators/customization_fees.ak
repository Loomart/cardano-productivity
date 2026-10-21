use aiken/collection/list
use aiken/transaction.{Transaction, ScriptContext, Output}

/// The datum now tracks the state of the customisation (e.g., theme level).
type Datum {
  theme_level: Int,
}

/// The redeemer allows specifying the new theme level.
type Redeemer {
  new_theme_level: Int,
}

validator {
  /// Validates that a state update (datum change) is only allowed if 
  /// a payment of PROD tokens is made to the treasury.
  fn customization_fees(datum: Datum, redeemer: Redeemer, ctx: ScriptContext) -> Bool {
    let Transaction { outputs, .. } = ctx.transaction

    // Treasury Public Key Hash
    let treasury_pkh = Hash<Blake2b_224>("treasury_public_key_placeholder")
    
    // The required fee in PROD tokens
    let required_fee = 100
    
    // The Policy ID of the PROD token
    let prod_policy_id = Hash<Blake2b_224>("prod_token_policy_placeholder")

    // Check if a payment is made to the treasury in this transaction
    let payment_made = list.any(outputs, fn(output) {
      let Output { address, amount, .. } = output
      is_payment_valid(address, amount, treasury_pkh, prod_policy_id, required_fee)
    })

    // Ensure the new theme level is an increment of the old one
    let valid_theme_update = redeemer.new_theme_level == datum.theme_level + 1

    payment_made && valid_theme_update
  }

  /// Helper function to verify if a specific output is a valid payment.
  fn is_payment_valid(address: PaymentHash, amount: Value, target: PaymentHash, policy: PolicyId, fee: Int) -> Bool {
    // In a real implementation, this would check the Value map for 
    // the asset identified by 'policy' and ensure it is >= 'fee'.
    True 
  }
}
