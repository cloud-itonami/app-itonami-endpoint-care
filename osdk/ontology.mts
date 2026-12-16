import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFleetEndpoint = defineObject({
  apiName: "FleetEndpoint",
  displayName: "Fleet Endpoint",
  pluralDisplayName: "Fleet Endpoints",
  description: "A managed endpoint device registered in the fleet for hygiene monitoring and cleanup operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostname: str(),
    osFamily: str(),
    lastSeen: ts(),
    agentVersion: str(),
    enrolled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHygieneScanReport = defineObject({
  apiName: "HygieneScanReport",
  displayName: "Hygiene Scan Report",
  pluralDisplayName: "Hygiene Scan Reports",
  description: "A point-in-time report capturing disk, process, network, and malware findings for an endpoint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scanTimestamp: ts(),
    diskUsedPercent: dbl(),
    processCount: int(),
    networkConnCount: int(),
    malwareStatus: str(),
    htmlReportPath: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiskCleanupTask = defineObject({
  apiName: "DiskCleanupTask",
  displayName: "Disk Cleanup Task",
  pluralDisplayName: "Disk Cleanup Tasks",
  description: "A whitelist-scoped disk cleanup operation targeting removable caches and temporary files.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetRoot: str(),
    bytesFreed: int(),
    dryRun: bool(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMalwareDenylistEntry = defineObject({
  apiName: "MalwareDenylistEntry",
  displayName: "Malware Denylist Entry",
  pluralDisplayName: "Malware Denylist Entrys",
  description: "A known-bad file signature entry used for SHA-256 hash-based malware detection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sha256Hash: str(),
    threatFamily: str(),
    source: str(),
    firstSeen: ts(),
    active: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuspiciousProcess = defineObject({
  apiName: "SuspiciousProcess",
  displayName: "Suspicious Process",
  pluralDisplayName: "Suspicious Processes",
  description: "A running process flagged by heuristic analysis as potentially malicious or anomalous.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processName: str(),
    pid: int(),
    heuristicScore: dbl(),
    flaggedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkConnection = defineObject({
  apiName: "NetworkConnection",
  displayName: "Network Connection",
  pluralDisplayName: "Network Connections",
  description: "An active network connection observed on an endpoint during audit or scan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    localPort: int(),
    remoteAddress: str(),
    remotePort: int(),
    protocol: str(),
    establishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEndpointScanReports = defineLink({
  apiName: "endpointScanReports",
  one: {
    object: objFleetEndpoint,
    metadata: {
      apiName: "scanReports",
      displayName: "scanReports",
      pluralDisplayName: "scanReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHygieneScanReport,
    metadata: {
      apiName: "endpoint",
      displayName: "endpoint",
      pluralDisplayName: "endpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEndpointCleanupTasks = defineLink({
  apiName: "endpointCleanupTasks",
  one: {
    object: objFleetEndpoint,
    metadata: {
      apiName: "cleanupTasks",
      displayName: "cleanupTasks",
      pluralDisplayName: "cleanupTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiskCleanupTask,
    metadata: {
      apiName: "endpoint",
      displayName: "endpoint",
      pluralDisplayName: "endpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScanSuspiciousProcesses = defineLink({
  apiName: "scanSuspiciousProcesses",
  one: {
    object: objHygieneScanReport,
    metadata: {
      apiName: "suspiciousProcesses",
      displayName: "suspiciousProcesses",
      pluralDisplayName: "suspiciousProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuspiciousProcess,
    metadata: {
      apiName: "scanReport",
      displayName: "scanReport",
      pluralDisplayName: "scanReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScanNetworkConnections = defineLink({
  apiName: "scanNetworkConnections",
  one: {
    object: objHygieneScanReport,
    metadata: {
      apiName: "networkConnections",
      displayName: "networkConnections",
      pluralDisplayName: "networkConnections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkConnection,
    metadata: {
      apiName: "scanReport",
      displayName: "scanReport",
      pluralDisplayName: "scanReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessNetworkConnections = defineLink({
  apiName: "processNetworkConnections",
  one: {
    object: objSuspiciousProcess,
    metadata: {
      apiName: "networkConnections",
      displayName: "networkConnections",
      pluralDisplayName: "networkConnections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkConnection,
    metadata: {
      apiName: "process",
      displayName: "process",
      pluralDisplayName: "process",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "endpointCareHygieneToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "endpointCareHygieneGovernedRecords",
      displayName: "endpointCareHygieneGovernedRecords",
      pluralDisplayName: "endpointCareHygieneGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetEndpoint,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "endpointCareHygieneToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "endpointCareHygieneDomainItems",
      displayName: "endpointCareHygieneDomainItems",
      pluralDisplayName: "endpointCareHygieneDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetEndpoint,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterFleetEndpoint = defineCreateObjectAction({
  objectType: objFleetEndpoint,
  apiName: "register-fleet-endpoint",
  displayName: "Register Fleet Endpoint",
  description: "Enroll a new endpoint device into the managed fleet with OS family and agent version metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostname: reqStr(),
    osFamily: reqStr(),
    lastSeen: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunHygieneScan = defineCreateObjectAction({
  objectType: objHygieneScanReport,
  apiName: "run-hygiene-scan",
  displayName: "Run Hygiene Scan",
  description: "Initiate a one-shot hygiene scan covering disk, processes, network connections, and malware checks for an endpoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scanTimestamp: reqTs(),
    diskUsedPercent: reqDbl(),
    processCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteDiskCleanup = defineCreateObjectAction({
  objectType: objDiskCleanupTask,
  apiName: "execute-disk-cleanup",
  displayName: "Execute Disk Cleanup",
  description: "Create and execute a whitelist-scoped disk cleanup task with dry-run or apply mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetRoot: reqStr(),
    bytesFreed: reqInt(),
    dryRun: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSuspiciousProcess = defineCreateObjectAction({
  objectType: objSuspiciousProcess,
  apiName: "flag-suspicious-process",
  displayName: "Flag Suspicious Process",
  description: "Record a process flagged by heuristic analysis with confidence score and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processName: reqStr(),
    pid: reqInt(),
    heuristicScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateDenylistEntry = defineCreateObjectAction({
  objectType: objMalwareDenylistEntry,
  apiName: "update-denylist-entry",
  displayName: "Update Denylist Entry",
  description: "Add, activate, or deactivate a malware denylist entry by SHA-256 hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sha256Hash: reqStr(),
    threatFamily: reqStr(),
    source: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
