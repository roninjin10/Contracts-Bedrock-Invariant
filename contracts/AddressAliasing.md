# `AddressAliasing` Invariants

## Address aliases are always able to be undone.
**Test:** [`FuzzAddressAliasing.sol#L32`](https://github.com/ethereum-optimism/optimism/blob/102c475cd4b6eb4cd38af848ebce72ed252a663d/packages/contracts-bedrock/contracts/echidna/FuzzAddressAliasing.sol#L32)

Asserts that an address that has been aliased with `applyL1ToL2Alias` can always be unaliased with `undoL1ToL2Alias`. 
