export const REPO_FULL_NAME = "cloud-itonami/app-itonami-endpoint-care" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-endpoint-care-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.endpointcarehygiene" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEndpointCare" as const;
export const ONTOLOGY_DISPLAY_NAME = "Endpoint Care Hygiene Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for local endpoint hygiene, malware detection, disk cleanup, and fleet monitoring across macOS, Linux, and Windows." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "endpointCareHygieneToRepositoryAnchor",
    "fromObject": "FleetEndpoint",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "endpointCareHygieneToCanonicalParent",
    "fromObject": "FleetEndpoint",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/endpoint-care-hygiene-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FleetEndpoint": "entityId",
  "HygieneScanReport": "entityId",
  "DiskCleanupTask": "entityId",
  "MalwareDenylistEntry": "entityId",
  "SuspiciousProcess": "entityId",
  "NetworkConnection": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-fleet-endpoint": {
    "objectType": "FleetEndpoint",
    "primaryKey": "entityId"
  },
  "run-hygiene-scan": {
    "objectType": "HygieneScanReport",
    "primaryKey": "entityId"
  },
  "execute-disk-cleanup": {
    "objectType": "DiskCleanupTask",
    "primaryKey": "entityId"
  },
  "flag-suspicious-process": {
    "objectType": "SuspiciousProcess",
    "primaryKey": "entityId"
  },
  "update-denylist-entry": {
    "objectType": "MalwareDenylistEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
