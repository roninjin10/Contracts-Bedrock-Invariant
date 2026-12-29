---
layout: home
title: Optimism contract invariants
description: Explore Forge and Echidna checks for Optimism Bedrock contracts, including withdrawal finalization, address aliases and base fee limits.

hero:
  name: Bedrock Contracts
  text: Invariant tests
  tagline: Explore the properties that Forge and Echidna check in Optimism Bedrock. Follow each invariant to its Solidity test.
  actions:
    - theme: brand
      text: Contracts
      link: /contracts/Bedrock
    - theme: alt
      text: How tests are documented
      link: /contracts/Bedrock#documentation-standard

features:
  - title: OptimismPortal
    details: When can a withdrawal be finalized, and what prevents a second finalization?
    link: /contracts/OptimismPortal
    linkText: Explore withdrawals
  - title: ResourceMetering
    details: See how gas usage changes the base fee and which limits apply from block to block.
    link: /contracts/ResourceMetering
    linkText: Check fee bounds
  - title: AddressAliasing
    details: Follow an L1 address to its L2 alias and see how the test recovers the original address.
    link: /contracts/AddressAliasing
    linkText: Trace an address
---
