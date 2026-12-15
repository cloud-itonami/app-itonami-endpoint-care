import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSuspiciousProcess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executablePath: {
      displayName: 'ExecutablePath';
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
    heuristicFlags: {
      displayName: 'HeuristicFlags';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pid: {
      displayName: 'Pid';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    processId: {
      displayName: 'ProcessId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    processName: {
      displayName: 'ProcessName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: true;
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
   * Record a process as suspicious based on heuristic flags such as temp-path execution or miner tokens.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executablePath: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heuristicFlags?: ActionParam.PrimitiveType<'string'> | null;

    readonly pid: ActionParam.PrimitiveType<'integer'>;

    readonly processId: ActionParam.PrimitiveType<'string'>;

    readonly processName: ActionParam.PrimitiveType<'string'>;

    readonly reportId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a process as suspicious based on heuristic flags such as temp-path execution or miner tokens.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSuspiciousProcess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSuspiciousProcess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a process as suspicious based on heuristic flags such as temp-path execution or miner tokens.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executablePath
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [heuristicFlags]
 * @param {ActionParam.PrimitiveType<"integer">} pid
 * @param {ActionParam.PrimitiveType<"string">} processId
 * @param {ActionParam.PrimitiveType<"string">} processName
 * @param {ActionParam.PrimitiveType<"string">} [reportId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSuspiciousProcess extends ActionDefinition<flagSuspiciousProcess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSuspiciousProcess';
    description: 'Record a process as suspicious based on heuristic flags such as temp-path execution or miner tokens.';
    displayName: 'Flag Suspicious Process';
    modifiedEntities: {
      SuspiciousProcess: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSuspiciousProcess.ParamsDefinition;
    rid: 'ri.action.flag-suspicious-process';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-suspicious-process';

    signatures: flagSuspiciousProcess.Signatures;
  };
  apiName: 'flagSuspiciousProcess';
  type: 'action';
  unsanitizedApiName: 'flag-suspicious-process';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSuspiciousProcess: flagSuspiciousProcess = {
  apiName: 'flagSuspiciousProcess',
  type: 'action',
  unsanitizedApiName: 'flag-suspicious-process',
  osdkMetadata: $osdkMetadata,
};
