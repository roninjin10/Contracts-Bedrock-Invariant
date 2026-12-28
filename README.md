# Bedrock contract invariants

This VitePress site documents the Forge and Echidna properties of Optimism
Bedrock contracts. Start with the [contract index](./contracts/Bedrock.md)
or explore [withdrawal finalization](./contracts/OptimismPortal.md),
[base fee limits](./contracts/ResourceMetering.md) and
[address aliases](./contracts/AddressAliasing.md).

## Preview locally

With Node.js and pnpm installed, run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by VitePress. Stop the development server with
Ctrl+C, then build and preview the production site.

```sh
pnpm build
pnpm preview
```

The build checks internal Markdown links. The Solidity tests and generator
live upstream. See [Generating the reference](./contracts/Bedrock.md#generating-the-reference)
for the source layout and package command.
