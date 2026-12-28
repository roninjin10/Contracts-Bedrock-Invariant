# `SafeCall` Invariants

## If `callWithMinGas` performs a call, then it must always provide at least the specified minimum gas limit to the subcontext.
**Test:** [`SafeCall.t.sol#L33`](https://github.com/ethereum-optimism/optimism/blob/102c475cd4b6eb4cd38af848ebce72ed252a663d/packages/contracts-bedrock/contracts/test/invariants/SafeCall.t.sol#L33)

If the check for remaining gas in `SafeCall.callWithMinGas` passes, the subcontext of the call below it must be provided at least `minGas` gas. 


## `callWithMinGas` reverts if there is not enough gas to pass to the subcontext.
**Test:** [`SafeCall.t.sol#L67`](https://github.com/ethereum-optimism/optimism/blob/102c475cd4b6eb4cd38af848ebce72ed252a663d/packages/contracts-bedrock/contracts/test/invariants/SafeCall.t.sol#L67)

If there is not enough gas in the callframe to ensure that `callWithMinGas` can provide the specified minimum gas limit to the subcontext of the call, then `callWithMinGas` must revert. 
