export const REPO_FULL_NAME = "cloud-itonami/app-itonami-endpoint-care" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-endpoint-care-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.endpointcarehygiene" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEndpointCare" as const;
export const ONTOLOGY_DISPLAY_NAME = "Endpoint Care Hygiene Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for local endpoint hygiene monitoring, disk cleanup, malware detection, and process/network auditing across consumer and enterprise fleets." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/endpoint-care-hygiene-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HygieneScanReport": "reportId",
  "DiskCleanupTask": "taskId",
  "MalwareDenylistEntry": "entryId",
  "SuspiciousProcess": "processId",
  "NetworkConnection": "connId",
  "FleetEndpoint": "endpointId"
} as const;
export const ACTION_BINDINGS = {
  "run-hygiene-scan": {
    "objectType": "HygieneScanReport",
    "primaryKey": "reportId"
  },
  "execute-disk-cleanup": {
    "objectType": "DiskCleanupTask",
    "primaryKey": "taskId"
  },
  "flag-suspicious-process": {
    "objectType": "SuspiciousProcess",
    "primaryKey": "processId"
  },
  "register-fleet-endpoint": {
    "objectType": "FleetEndpoint",
    "primaryKey": "endpointId"
  },
  "update-denylist-entry": {
    "objectType": "MalwareDenylistEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
