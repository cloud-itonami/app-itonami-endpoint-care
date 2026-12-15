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
    endpointId: {
      displayName: 'EndpointId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
      nullable: false;
      type: 'string';
    };
    networkConnCount: {
      displayName: 'NetworkConnCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    processCount: {
      displayName: 'ProcessCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Trigger a one-shot scan of disk, processes, network, and malware status, producing a new scan report.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diskUsedPercent: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointId?: ActionParam.PrimitiveType<'string'> | null;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly htmlReportPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly malwareStatus: ActionParam.PrimitiveType<'string'>;

    readonly networkConnCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly processCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a one-shot scan of disk, processes, network, and malware status, producing a new scan report.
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
 * Trigger a one-shot scan of disk, processes, network, and malware status, producing a new scan report.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} diskUsedPercent
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [endpointId]
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [htmlReportPath]
 * @param {ActionParam.PrimitiveType<"string">} malwareStatus
 * @param {ActionParam.PrimitiveType<"integer">} [networkConnCount]
 * @param {ActionParam.PrimitiveType<"integer">} [processCount]
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runHygieneScan extends ActionDefinition<runHygieneScan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runHygieneScan';
    description: 'Trigger a one-shot scan of disk, processes, network, and malware status, producing a new scan report.';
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
