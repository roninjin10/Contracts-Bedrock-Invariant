# `L2OutputOracle` Invariants

## The block number of the output root proposals should monotonically increase.
**Test:** [`L2OutputOracle.t.sol#L59`](https://github.com/ethereum-optimism/optimism/blob/102c475cd4b6eb4cd38af848ebce72ed252a663d/packages/contracts-bedrock/contracts/test/invariants/L2OutputOracle.t.sol#L59)

When a new output is submitted, it should never be allowed to correspond to a block number that is less than the current output. 
