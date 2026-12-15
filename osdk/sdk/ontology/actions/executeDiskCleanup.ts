import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeDiskCleanup {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bytesFreed: {
      displayName: 'BytesFreed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filesRemoved: {
      displayName: 'FilesRemoved';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDryRun: {
      displayName: 'IsDryRun';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetRoot: {
      displayName: 'TargetRoot';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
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
   * Initiate a whitelist-only cleanup task against a target root, defaulting to dry-run mode.
   */
  export interface Params {
    readonly bytesFreed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filesRemoved: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDryRun: ActionParam.PrimitiveType<'boolean'>;

    readonly reportId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetRoot: ActionParam.PrimitiveType<'string'>;

    readonly taskId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a whitelist-only cleanup task against a target root, defaulting to dry-run mode.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeDiskCleanup.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeDiskCleanup.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a whitelist-only cleanup task against a target root, defaulting to dry-run mode.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [bytesFreed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} filesRemoved
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDryRun
 * @param {ActionParam.PrimitiveType<"string">} [reportId]
 * @param {ActionParam.PrimitiveType<"string">} targetRoot
 * @param {ActionParam.PrimitiveType<"string">} taskId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeDiskCleanup extends ActionDefinition<executeDiskCleanup.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeDiskCleanup';
    description: 'Initiate a whitelist-only cleanup task against a target root, defaulting to dry-run mode.';
    displayName: 'Execute Disk Cleanup';
    modifiedEntities: {
      DiskCleanupTask: {
        created: true;
        modified: false;
      };
    };
    parameters: executeDiskCleanup.ParamsDefinition;
    rid: 'ri.action.execute-disk-cleanup';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-disk-cleanup';

    signatures: executeDiskCleanup.Signatures;
  };
  apiName: 'executeDiskCleanup';
  type: 'action';
  unsanitizedApiName: 'execute-disk-cleanup';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeDiskCleanup: executeDiskCleanup = {
  apiName: 'executeDiskCleanup',
  type: 'action',
  unsanitizedApiName: 'execute-disk-cleanup',
  osdkMetadata: $osdkMetadata,
};
