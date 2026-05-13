<p align="center">
  <a href="https://app.ckbccc.com/">
    <img alt="Logo" src="https://raw.githubusercontent.com/ckb-devrel/ccc/master/assets/logoAndText.svg" style="height: 8rem; max-width: 90%; padding: 0.5rem 0;" />
  </a>
</p>

<h1 align="center" style="font-size: 48px;">
  CCC's support for did:ckb
</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/@ckb-ccc/identity"><img
    alt="NPM Version" src="https://img.shields.io/npm/v/%40ckb-ccc%2Fidentity"
  /></a>
  <img alt="GitHub commit activity" src="https://img.shields.io/github/commit-activity/m/ckb-devrel/ccc" />
  <img alt="GitHub last commit" src="https://img.shields.io/github/last-commit/ckb-devrel/ccc/master" />
  <img alt="GitHub branch check runs" src="https://img.shields.io/github/check-runs/ckb-devrel/ccc/master" />
  <a href="https://docs.ckbccc.com/"><img
    alt="Docs" src="https://img.shields.io/website?url=https%3A%2F%2Fdocs.ckbccc.com%2F&label=Docs"
  /></a>
</p>

<p align="center">
  CCC - CKBers' Codebase is a one-stop solution for your CKB JS/TS ecosystem development.
  <br />
  This package adds support for <a href="https://github.com/web5fans/web5-wips/blob/master/01.md">did:ckb</a>,
  the Decentralized Identifier method defined in WIP-01 and implemented in
  <a href="https://github.com/web5fans/did-ckb">web5fans/did-ckb</a>.
</p>

<h3 align="center">
  Read more about CCC on <a href="https://docs.ckbccc.com">our website</a> or <a href="https://github.com/ckb-devrel/ccc">GitHub Repo</a>.
</h3>

## Quick start

```bash
pnpm add @ckb-ccc/identity @ckb-ccc/core
```

### Resolve a DID

```ts
import { ccc } from "@ckb-ccc/core";
import { resolveDid } from "@ckb-ccc/identity";

const client = new ccc.ClientPublicTestnet();
const record = await resolveDid(client, "did:ckb:qq2m72a2vas4e5ovcpxoedscguuu4nba");
if (record) {
  console.log(record.profile.displayName, record.document);
}
```

### Mint a new DID

```ts
import { buildCreateTx } from "@ckb-ccc/identity";

const { tx, did } = await buildCreateTx(signer, {
  profile: {
    displayName: "Margot Weil",
    bio: "Conservation lab tech",
  },
  alsoKnownAs: ["at://margot.bsky.social"],
});
const hash = await signer.sendTransaction(tx);
```

### Update an existing DID

```ts
import { buildDocument, buildUpdateTx, resolveDid } from "@ckb-ccc/identity";

const record = await resolveDid(client, did);
if (!record) throw new Error("DID not found");

const document = buildDocument(
  { displayName: "Renamed", bio: record.profile.bio },
  { alsoKnownAs: ["at://renamed.bsky.social"] },
);
const tx = await buildUpdateTx(signer, { did, document });
await signer.sendTransaction(tx);
```

### Reverse lookup

```ts
import { listDidsByLock } from "@ckb-ccc/identity";

const addressObj = await signer.getRecommendedAddressObj();
const owned = await listDidsByLock(client, addressObj.script);
console.log(owned.map((r) => r.did));
```

### Migrate from did:plc

```ts
import { buildMigrationTx, fetchPlcLog, getGenesisOperation } from "@ckb-ccc/identity";

const log = await fetchPlcLog("did:plc:bxvfvvygwbcnbmknn73t6pbu");
const genesis = getGenesisOperation(log);

const { tx, did } = await buildMigrationTx(signer, {
  sourceDid: "did:plc:bxvfvvygwbcnbmknn73t6pbu",
  genesisOperation: genesis,
  rotationKeyIndex: 0,
  rotationPrivateKeyHex: "0x…", // a rotation key declared in the genesis op
  profile: { displayName: "Alice" },
});
await signer.sendTransaction(tx);
```

The migration witness carries just the genesis operation, per WIP-02 §3.1.1.
The contract verifies the genesis self-signature and a final signature
produced by `signRotationHash` over the CKB transaction hash.

## What's in this package

- **Identifier algorithm** (`computeDidArgs`, `argsToDid`, `didToArgs`,
  `isDidCkb`). Uses CCC's `hashTypeId` (BLAKE2b with the `ckb-default-hash`
  personalization) and truncates to 20 bytes, then base32-encodes per
  WIP-01 §2.2.
- **On-chain Type Script bindings** (`deploymentForClient`, `didCkbCellDep`,
  `didCkbTypeScript`) for mainnet and testnet. Hashes are sourced from the
  upstream `web5fans/did-ckb` README.
- **Molecule schemas** (`DidCkbData`, `DidCkbDataV1`, `PlcAuthorization`,
  `DidCkbWitness`). Compiled with `ccc.mol`.
- **DAG-CBOR document codec** (`buildDocument`, `encodeDocument`,
  `decodeDocument`, `extractProfile`). A `services.profile` convention
  carries the human-friendly profile (display name, avatar, bio) inline.
- **Transaction builders** (`buildCreateTx`, `buildUpdateTx`,
  `buildDeactivateTx`, `buildMigrationTx`). Each accepts a CCC signer and
  returns a fully built transaction ready for `signer.sendTransaction`.
- **Resolver** (`findDidCell`, `resolveDid`, `listDidsByLock`). Reads Live
  DID Metadata Cells from the indexer and decodes them into a typed record.
- **History walk** (`getDidHistory`). Walks the cell chain backwards through
  transaction inputs to produce the ordered list of CREATE/UPDATE/MIGRATE
  operations on a DID.
- **PLC helpers** (`@ckb-ccc/identity/plc`). Fetch a did:plc log from the
  public directory, parse rotation keys, sign a 32-byte CKB transaction
  hash with a rotation private key (secp256k1 or p256, no prehash).

## Capacity model

A DID Metadata Cell on chain holds storage rent for its contents: lock
script + type script + cell framing + DAG-CBOR document. The transaction
builders compute the minimum capacity exactly and add a 200 CKB reserve so
the holder can grow the document on a future update without re-funding.
Expect 300 to 600 CKB total. Recoverable on deactivation.

## License

MIT.
