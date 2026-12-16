import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runHygieneScan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diskUsedPercent: {
      displayName: 'DiskUsedPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    htmlReportPath: {
      displayName: 'HtmlReportPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    malwareStatus: {
      displayName: 'MalwareStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    networkConnCount: {
      displayName: 'NetworkConnCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    processCount: {
      displayName: 'ProcessCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scanTimestamp: {
      displayName: 'ScanTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiate a one-shot hygiene scan covering disk, processes, network connections, and malware checks for an endpoint.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diskUsedPercent: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly htmlReportPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly malwareStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly networkConnCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly processCount: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scanTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a one-shot hygiene scan covering disk, processes, network connections, and malware checks for an endpoint.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runHygieneScan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runHygieneScan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a one-shot hygiene scan covering disk, processes, network connections, and malware checks for an endpoint.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} diskUsedPercent
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [htmlReportPath]
 * @param {ActionParam.PrimitiveType<"string">} [malwareStatus]
 * @param {ActionParam.PrimitiveType<"integer">} [networkConnCount]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} processCount
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} scanTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runHygieneScan extends ActionDefinition<runHygieneScan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runHygieneScan';
    description: 'Initiate a one-shot hygiene scan covering disk, processes, network connections, and malware checks for an endpoint.';
    displayName: 'Run Hygiene Scan';
    modifiedEntities: {
      HygieneScanReport: {
        created: true;
        modified: false;
      };
    };
    parameters: runHygieneScan.ParamsDefinition;
    rid: 'ri.action.run-hygiene-scan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-hygiene-scan';

    signatures: runHygieneScan.Signatures;
  };
  apiName: 'runHygieneScan';
  type: 'action';
  unsanitizedApiName: 'run-hygiene-scan';
  osdkMetadata: typeof $osdkMetadata;
}

export const runHygieneScan: runHygieneScan = {
  apiName: 'runHygieneScan',
  type: 'action',
  unsanitizedApiName: 'run-hygiene-scan',
  osdkMetadata: $osdkMetadata,
};
