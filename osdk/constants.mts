export const REPO_FULL_NAME = "cloud-itonami/app-itonami-live" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-live-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.appitonamilive" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLive" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Live Room Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the live-streaming room catalog and broadcast scheduling layer backed by AT Protocol PDS records, covering rooms, schedules, stream sessions, worker bundles, route handlers, and PDS recor" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "appItonamiLiveToRepositoryAnchor",
    "fromObject": "Room",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "appItonamiLiveToCanonicalParent",
    "fromObject": "Room",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/app-itonami-live-osdk/1" as const;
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
  "WorkerBundle": "entityId",
  "RouteHandler": "entityId",
  "PdsRecord": "entityId"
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
  "deploy-worker-bundle": {
    "objectType": "WorkerBundle",
    "primaryKey": "entityId"
  },
  "sync-pds-record": {
    "objectType": "PdsRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
