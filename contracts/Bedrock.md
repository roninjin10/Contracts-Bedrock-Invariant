# Bedrock invariants

Choose a contract to see the properties its Forge or Echidna tests check. Each **Test** link opens the corresponding Solidity file in the Optimism repository.

<!-- Do not modify the following section manually. It will be automatically generated on running `yarn autogen:invariant-docs` -->
<!-- START autoTOC -->

## Table of Contents
- [AddressAliasing](./AddressAliasing.md)
- [Burn](./Burn.md)
- [CrossDomainMessenger](./CrossDomainMessenger.md)
- [Encoding](./Encoding.md)
- [Hashing](./Hashing.md)
- [L2OutputOracle](./L2OutputOracle.md)
- [OptimismPortal](./OptimismPortal.md)
- [ResourceMetering](./ResourceMetering.md)
- [SafeCall](./SafeCall.md)
- [SystemConfig](./SystemConfig.md)
<!-- END autoTOC -->

## Generating the reference

This site contains a snapshot of the Markdown. The Solidity tests and the
[invariant documentation generator](https://github.com/ethereum-optimism/optimism/blob/102c475cd4b6eb4cd38af848ebce72ed252a663d/packages/contracts-bedrock/scripts/invariant-doc-gen.ts)
live in the Optimism monorepo. The links point to the [June 2023 snapshot](https://github.com/ethereum-optimism/optimism/tree/102c475cd4b6eb4cd38af848ebce72ed252a663d/packages/contracts-bedrock) that still includes the Echidna tests.

To regenerate the Markdown, use an Optimism checkout at that revision with its
dependencies installed. From its root, run the package script in a subshell.

```sh
(cd packages/contracts-bedrock && yarn autogen:invariant-docs)
```

When copying regenerated pages here, keep the Fuzz and Forge links pointed at
the same upstream revision as the generator and preserve their line numbers.
Use `pnpm dev` in this repository to preview the pages.

## Documentation Standard

The generator recognizes two kinds of invariant tests.

### Forge Invariants

All `forge` invariant tests must exist within the `contracts/test/invariants` folder, and the file name should be
`<ContractName>.t.sol`, where `<ContractName>` is the name of the contract that is being tested.

Document each Forge invariant with a title and a description.

```solidity
/**
 * @custom:invariant <title>
 *
 * <longDescription>
 */
function invariant_<shortDescription>() external {
    // ...
}
```

### Echidna Invariants

All `echidna` invariant tests must exist within the `contracts/echidna` folder, and the file name should be
`Fuzz<ContractName>.sol`, where `<ContractName>` is the name of the contract that is being tested.

Document each Echidna property with a title and a description.

```solidity
/**
 * @custom:invariant <title>
 *
 * <longDescription>
 */
function echidna_<shortDescription>() external view returns (bool) {
    // ...
}
```
