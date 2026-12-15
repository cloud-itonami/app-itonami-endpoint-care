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
  description: "Common governed interface for cloud-itonami/app-itonami-endpoint-care under ADR-2608130100 and ADR-0093.",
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

export const objHygieneScanReport = defineObject({
  apiName: "HygieneScanReport",
  displayName: "Hygiene Scan Report",
  pluralDisplayName: "Hygiene Scan Reports",
  description: "A single JSON or HTML scan report produced by the endpoint-care scan command, covering disk, processes, network, and malware status.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    generatedAt: ts(),
    diskUsedPercent: dbl(),
    malwareStatus: str(),
    processCount: int(),
    networkConnCount: int(),
    htmlReportPath: str(),
    endpointId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiskCleanupTask = defineObject({
  apiName: "DiskCleanupTask",
  displayName: "Disk Cleanup Task",
  pluralDisplayName: "Disk Cleanup Tasks",
  description: "A whitelist-only cleanup operation targeting removable files, with dry-run and apply modes.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    targetRoot: str(),
    isDryRun: bool(),
    filesRemoved: int(),
    bytesFreed: int(),
    executedAt: ts(),
    reportId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMalwareDenylistEntry = defineObject({
  apiName: "MalwareDenylistEntry",
  displayName: "Malware Denylist Entry",
  pluralDisplayName: "Malware Denylist Entrys",
  description: "A SHA-256 hash entry in the bundled denylist used for malware detection.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    sha256Hash: str(),
    threatName: str(),
    isBundled: bool(),
    addedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuspiciousProcess = defineObject({
  apiName: "SuspiciousProcess",
  displayName: "Suspicious Process",
  pluralDisplayName: "Suspicious Processes",
  description: "A running process flagged by v0 heuristics such as temp-path execution or miner tokens.",
  primaryKeyPropertyApiName: "processId",
  titlePropertyApiName: "processId",
  implementsInterfaces: interfaceMapping,
  properties: {
    processId: str(),
    processName: str(),
    pid: int(),
    executablePath: str(),
    heuristicFlags: str(),
    detectedAt: ts(),
    reportId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkConnection = defineObject({
  apiName: "NetworkConnection",
  displayName: "Network Connection",
  pluralDisplayName: "Network Connections",
  description: "An active network connection observed during audit, including local and remote endpoints.",
  primaryKeyPropertyApiName: "connId",
  titlePropertyApiName: "connId",
  implementsInterfaces: interfaceMapping,
  properties: {
    connId: str(),
    localPort: int(),
    remoteAddress: str(),
    remotePort: int(),
    protocol: str(),
    ownerPid: int(),
    reportId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetEndpoint = defineObject({
  apiName: "FleetEndpoint",
  displayName: "Fleet Endpoint",
  pluralDisplayName: "Fleet Endpoints",
  description: "A managed endpoint machine in the enterprise fleet that runs the endpoint-care agent.",
  primaryKeyPropertyApiName: "endpointId",
  titlePropertyApiName: "endpointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    endpointId: str(),
    hostname: str(),
    osFamily: str(),
    agentVersion: str(),
    lastSeenAt: ts(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScanReportForEndpoint = defineLink({
  apiName: "scanReportForEndpoint",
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
  manyForeignKeyProperty: "endpointId",
});

export const linkCleanupTaskInReport = defineLink({
  apiName: "cleanupTaskInReport",
  one: {
    object: objHygieneScanReport,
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
      apiName: "sourceReport",
      displayName: "sourceReport",
      pluralDisplayName: "sourceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkSuspiciousProcessInReport = defineLink({
  apiName: "suspiciousProcessInReport",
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
      apiName: "sourceReport",
      displayName: "sourceReport",
      pluralDisplayName: "sourceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkNetworkConnInReport = defineLink({
  apiName: "networkConnInReport",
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
      apiName: "sourceReport",
      displayName: "sourceReport",
      pluralDisplayName: "sourceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkMalwareEntryMatchedInScan = defineLink({
  apiName: "malwareEntryMatchedInScan",
  one: {
    object: objMalwareDenylistEntry,
    metadata: {
      apiName: "matchedReports",
      displayName: "matchedReports",
      pluralDisplayName: "matchedReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHygieneScanReport,
    metadata: {
      apiName: "matchedEntry",
      displayName: "matchedEntry",
      pluralDisplayName: "matchedEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionRunHygieneScan = defineCreateObjectAction({
  objectType: objHygieneScanReport,
  apiName: "run-hygiene-scan",
  displayName: "Run Hygiene Scan",
  description: "Trigger a one-shot scan of disk, processes, network, and malware status, producing a new scan report.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    generatedAt: reqTs(),
    diskUsedPercent: reqDbl(),
    malwareStatus: reqStr(),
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
  description: "Initiate a whitelist-only cleanup task against a target root, defaulting to dry-run mode.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    targetRoot: reqStr(),
    isDryRun: reqBool(),
    filesRemoved: reqInt(),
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
  description: "Record a process as suspicious based on heuristic flags such as temp-path execution or miner tokens.",
  status: "active",
  parameterConfiguration: {
    processId: reqStr(),
    processName: reqStr(),
    pid: reqInt(),
    executablePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterFleetEndpoint = defineCreateObjectAction({
  objectType: objFleetEndpoint,
  apiName: "register-fleet-endpoint",
  displayName: "Register Fleet Endpoint",
  description: "Register a new endpoint machine into the managed fleet with its OS family and agent version.",
  status: "active",
  parameterConfiguration: {
    endpointId: reqStr(),
    hostname: reqStr(),
    osFamily: reqStr(),
    agentVersion: reqStr(),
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
  description: "Add or update a SHA-256 hash entry in the malware denylist with threat classification.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    sha256Hash: reqStr(),
    threatName: reqStr(),
    isBundled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
