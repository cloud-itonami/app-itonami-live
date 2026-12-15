import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-live under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRoom = defineObject({
  apiName: "Room",
  displayName: "Room",
  pluralDisplayName: "Rooms",
  description: "A streamer's channel registered in the live-room catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roomName: str(),
    streamerDid: str(),
    pdsRecordUri: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBroadcastSchedule = defineObject({
  apiName: "BroadcastSchedule",
  displayName: "Broadcast Schedule",
  pluralDisplayName: "Broadcast Schedules",
  description: "A scheduled broadcast event tied to a specific room.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    title: str(),
    isRecurring: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStreamSession = defineObject({
  apiName: "StreamSession",
  displayName: "Stream Session",
  pluralDisplayName: "Stream Sessions",
  description: "A live broadcast session that occurred within a room.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    endedAt: ts(),
    durationSeconds: int(),
    peakViewers: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPdsRecord = defineObject({
  apiName: "PdsRecord",
  displayName: "PDS Record",
  pluralDisplayName: "PDS Records",
  description: "An AT Protocol Personal Data Server record backing a room or schedule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordCid: str(),
    recordType: str(),
    repoDid: str(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRouteHandler = defineObject({
  apiName: "RouteHandler",
  displayName: "Route Handler",
  pluralDisplayName: "Route Handlers",
  description: "A ClojureScript route handler that answers requests for the appview.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePath: str(),
    handlerNs: str(),
    isTested: bool(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerBundle = defineObject({
  apiName: "WorkerBundle",
  displayName: "Worker Bundle",
  pluralDisplayName: "Worker Bundles",
  description: "The compiled ClojureScript worker bundle deployed to Cloudflare Workers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundlePath: str(),
    targetFramework: str(),
    buildTimestamp: ts(),
    isDeployed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRoomHasSchedule = defineLink({
  apiName: "roomHasSchedule",
  one: {
    object: objRoom,
    metadata: {
      apiName: "schedules",
      displayName: "schedules",
      pluralDisplayName: "schedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBroadcastSchedule,
    metadata: {
      apiName: "room",
      displayName: "room",
      pluralDisplayName: "room",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoomHostsSession = defineLink({
  apiName: "roomHostsSession",
  one: {
    object: objRoom,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStreamSession,
    metadata: {
      apiName: "room",
      displayName: "room",
      pluralDisplayName: "room",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoomBackedByRecord = defineLink({
  apiName: "roomBackedByRecord",
  one: {
    object: objRoom,
    metadata: {
      apiName: "backingRecords",
      displayName: "backingRecords",
      pluralDisplayName: "backingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPdsRecord,
    metadata: {
      apiName: "room",
      displayName: "room",
      pluralDisplayName: "room",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteServesRoom = defineLink({
  apiName: "routeServesRoom",
  one: {
    object: objRouteHandler,
    metadata: {
      apiName: "servedRooms",
      displayName: "servedRooms",
      pluralDisplayName: "servedRooms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoom,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerBundleContainsRoute = defineLink({
  apiName: "workerBundleContainsRoute",
  one: {
    object: objWorkerBundle,
    metadata: {
      apiName: "routes",
      displayName: "routes",
      pluralDisplayName: "routes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteHandler,
    metadata: {
      apiName: "bundle",
      displayName: "bundle",
      pluralDisplayName: "bundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRoom = defineCreateObjectAction({
  objectType: objRoom,
  apiName: "register-room",
  displayName: "Register Room",
  description: "Register a new room in the catalog with its streamer DID and PDS record URI.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roomName: reqStr(),
    streamerDid: reqStr(),
    pdsRecordUri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleBroadcast = defineCreateObjectAction({
  objectType: objBroadcastSchedule,
  apiName: "schedule-broadcast",
  displayName: "Schedule Broadcast",
  description: "Create a new broadcast schedule entry for a room.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    title: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseStreamSession = defineCreateObjectAction({
  objectType: objStreamSession,
  apiName: "close-stream-session",
  displayName: "Close Stream Session",
  description: "Mark a stream session as ended and record its final duration and peak viewers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    durationSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncPdsRecord = defineCreateObjectAction({
  objectType: objPdsRecord,
  apiName: "sync-pds-record",
  displayName: "Sync PDS Record",
  description: "Trigger a sync of a PDS record from the AT Protocol Personal Data Server.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordCid: reqStr(),
    recordType: reqStr(),
    repoDid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWorkerBundle = defineCreateObjectAction({
  objectType: objWorkerBundle,
  apiName: "deploy-worker-bundle",
  displayName: "Deploy Worker Bundle",
  description: "Mark a compiled worker bundle as deployed to Cloudflare Workers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundlePath: reqStr(),
    targetFramework: reqStr(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
