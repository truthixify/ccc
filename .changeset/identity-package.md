---
"@ckb-ccc/identity": minor
---

feat(identity): new `@ckb-ccc/identity` package for `did:ckb`

Adds CCC's support for the `did:ckb` Decentralized Identifier method
(WIP-01) and its `did:plc` migration extension (WIP-02). Public surface:

- Identifier helpers: `computeDidArgs`, `argsToDid`, `didToArgs`,
  `isDidCkb`.
- Deployment lookup for the `did-ckb-ts` Type Script on mainnet/testnet:
  `deploymentForClient`, `didCkbCellDep`, `didCkbTypeScript`.
- Molecule schemas: `DidCkbData`, `DidCkbDataV1`, `PlcAuthorization`,
  `DidCkbWitness`.
- DAG-CBOR document codec + `services.profile` convention:
  `buildDocument`, `encodeDocument`, `decodeDocument`, `extractProfile`,
  `defaultAvatarUrl`, `isDefaultAvatar`.
- Transaction builders: `buildCreateTx`, `buildUpdateTx`,
  `buildDeactivateTx`, `buildMigrationTx`.
- Resolver: `findDidCell`, `resolveDid`, `listDidsByLock`,
  `getDidHistory`.
- `@ckb-ccc/identity/plc` subpath: `fetchPlcLog`,
  `getGenesisOperation`, `getRotationKeys`, `parseDidKey`,
  `signRotationHash`, `verifyPrivateKeyMatch`.
