# `Burn` Invariants

## `eth(uint256)` always burns the exact amount of eth passed.
**Test:** [`FuzzBurn.sol#L35`](https://github.com/ethereum-optimism/optimism/blob/102c475cd4b6eb4cd38af848ebce72ed252a663d/packages/contracts-bedrock/contracts/echidna/FuzzBurn.sol#L35)

Asserts that when `Burn.eth(uint256)` is called, it always burns the exact amount of ETH passed to the function. 


## `gas(uint256)` always burns at least the amount of gas passed.
**Test:** [`FuzzBurn.sol#L77`](https://github.com/ethereum-optimism/optimism/blob/102c475cd4b6eb4cd38af848ebce72ed252a663d/packages/contracts-bedrock/contracts/echidna/FuzzBurn.sol#L77)

Asserts that when `Burn.gas(uint256)` is called, it always burns at least the amount of gas passed to the function. 
