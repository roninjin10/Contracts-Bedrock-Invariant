# `Hashing` Invariants

## `hashCrossDomainMessage` reverts if `version` is > `1`.
**Test:** [`FuzzHashing.sol#L120`](https://github.com/ethereum-optimism/optimism/blob/102c475cd4b6eb4cd38af848ebce72ed252a663d/packages/contracts-bedrock/contracts/echidna/FuzzHashing.sol#L120)

The `hashCrossDomainMessage` function should always revert if the `version` passed is > `1`. 


## `version` = `0`: `hashCrossDomainMessage` and `hashCrossDomainMessageV0` are equivalent.
**Test:** [`FuzzHashing.sol#L132`](https://github.com/ethereum-optimism/optimism/blob/102c475cd4b6eb4cd38af848ebce72ed252a663d/packages/contracts-bedrock/contracts/echidna/FuzzHashing.sol#L132)

If the version passed is 0, `hashCrossDomainMessage` and `hashCrossDomainMessageV0` should be equivalent. 


## `version` = `1`: `hashCrossDomainMessage` and `hashCrossDomainMessageV1` are equivalent.
**Test:** [`FuzzHashing.sol#L145`](https://github.com/ethereum-optimism/optimism/blob/102c475cd4b6eb4cd38af848ebce72ed252a663d/packages/contracts-bedrock/contracts/echidna/FuzzHashing.sol#L145)

If the version passed is 1, `hashCrossDomainMessage` and `hashCrossDomainMessageV1` should be equivalent. 
