export {
  DID_CKB_MAINNET,
  DID_CKB_TESTNET,
  deploymentForClient,
  didCkbCellDep,
  didCkbTypeScript,
  type DidCkbDeployment,
} from "./deployment.js";

export { base32Decode, base32Encode } from "./base32.js";

export {
  argsToDid,
  computeDidArgs,
  didToArgs,
  isDidCkb,
} from "./identifier.js";

export {
  DidCkbData,
  DidCkbDataV1,
  DidCkbWitness,
  PlcAuthorization,
} from "./molecule.js";

export {
  DEFAULT_AVATAR_BASE,
  PROFILE_SERVICE_KEY,
  PROFILE_SERVICE_TYPE,
  buildDocument,
  decodeDocument,
  defaultAvatarUrl,
  encodeDocument,
  extractProfile,
  isDefaultAvatar,
  type DidDocument,
  type Services,
  type VellumProfile,
  type VerificationMethods,
} from "./profile.js";

export {
  buildCreateTx,
  buildDeactivateTx,
  buildMigrationTx,
  buildUpdateTx,
  type CreateTxInput,
  type CreateTxResult,
  type MigrationInput,
  type UpdateTxInput,
} from "./transactions.js";

export {
  findDidCell,
  listDidsByLock,
  resolveDid,
  type DidRecord,
} from "./resolver.js";

export {
  getDidHistory,
  type HistoryAction,
  type HistoryEntry,
} from "./history.js";

export * as plc from "./plc/index.js";
