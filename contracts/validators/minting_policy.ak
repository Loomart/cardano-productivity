use aiken/collection/list
use aiken/crypto
use aiken/transaction.{Transaction, ScriptContext}

validator {
  /// The minting policy for the PROD token.
  /// It allows minting if the transaction is signed by the owner.
  fn minting_policy(redeemer: Void, ctx: ScriptContext) -> Bool {
    let Transaction { extra_signatories, .. } = ctx.transaction

    // Replace this hash with the actual Public Key Hash of the owner
    let owner_pkh = Hash<Blake2b_224>("owner_public_key_placeholder")

    // Check if the owner's public key hash is among the transaction signatories
    list.contains(extra_signatories, owner_pkh)
  }
}
