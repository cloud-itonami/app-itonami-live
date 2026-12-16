<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-live — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-live-v1`
- **Display Name**: Itonami Live Room Catalog
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appItonamiLiveToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appItonamiLiveToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Room` (PK: `entityId`) — A streamer's channel in the live-show catalog, identified by a DID-based URI.
- `BroadcastSchedule` (PK: `entityId`) — A scheduled broadcast event linking a room to a specific time window.
- `StreamSession` (PK: `entityId`) — An active or historical live-stream session tied to a room and its broadcast schedule.
- `WorkerBundle` (PK: `entityId`) — A deployed ClojureScript worker artifact serving the appview routes.
- `RouteHandler` (PK: `entityId`) — A pure ClojureScript function that answers an HTTP request within the appview.
- `PdsRecord` (PK: `entityId`) — An AT Protocol Personal Data Server record synced from the upstream PDS.
