export const REPO_FULL_NAME = "cloud-itonami/app-itonami-live" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-live-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.liveroomregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLive" as const;
export const ONTOLOGY_DISPLAY_NAME = "Live Room Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the live-streaming room catalog and broadcast schedule registry backed by AT Protocol PDS records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/live-room-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Room": "entityId",
  "BroadcastSchedule": "entityId",
  "StreamSession": "entityId",
  "PdsRecord": "entityId",
  "RouteHandler": "entityId",
  "WorkerBundle": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-room": {
    "objectType": "Room",
    "primaryKey": "entityId"
  },
  "schedule-broadcast": {
    "objectType": "BroadcastSchedule",
    "primaryKey": "entityId"
  },
  "close-stream-session": {
    "objectType": "StreamSession",
    "primaryKey": "entityId"
  },
  "sync-pds-record": {
    "objectType": "PdsRecord",
    "primaryKey": "entityId"
  },
  "deploy-worker-bundle": {
    "objectType": "WorkerBundle",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
