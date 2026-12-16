<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-endpoint-care — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-endpoint-care-v1`
- **Display Name**: Endpoint Care Hygiene Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `endpointCareHygieneToRepositoryAnchor` -> `gov.RepositoryAnchor`, `endpointCareHygieneToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FleetEndpoint` (PK: `entityId`) — A managed endpoint device registered in the fleet for hygiene monitoring and cleanup operations.
- `HygieneScanReport` (PK: `entityId`) — A point-in-time report capturing disk, process, network, and malware findings for an endpoint.
- `DiskCleanupTask` (PK: `entityId`) — A whitelist-scoped disk cleanup operation targeting removable caches and temporary files.
- `MalwareDenylistEntry` (PK: `entityId`) — A known-bad file signature entry used for SHA-256 hash-based malware detection.
- `SuspiciousProcess` (PK: `entityId`) — A running process flagged by heuristic analysis as potentially malicious or anomalous.
- `NetworkConnection` (PK: `entityId`) — An active network connection observed on an endpoint during audit or scan.
