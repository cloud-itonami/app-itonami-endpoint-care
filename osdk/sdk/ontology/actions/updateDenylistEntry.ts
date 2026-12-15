import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateDenylistEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    addedAt: {
      displayName: 'AddedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    entryId: {
      displayName: 'EntryId';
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
    isBundled: {
      displayName: 'IsBundled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sha256Hash: {
      displayName: 'Sha256Hash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    threatName: {
      displayName: 'ThreatName';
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
   * Add or update a SHA-256 hash entry in the malware denylist with threat classification.
   */
  export interface Params {
    readonly addedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBundled: ActionParam.PrimitiveType<'boolean'>;

    readonly sha256Hash: ActionParam.PrimitiveType<'string'>;

    readonly threatName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add or update a SHA-256 hash entry in the malware denylist with threat classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateDenylistEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateDenylistEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add or update a SHA-256 hash entry in the malware denylist with threat classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [addedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isBundled
 * @param {ActionParam.PrimitiveType<"string">} sha256Hash
 * @param {ActionParam.PrimitiveType<"string">} threatName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateDenylistEntry extends ActionDefinition<updateDenylistEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateDenylistEntry';
    description: 'Add or update a SHA-256 hash entry in the malware denylist with threat classification.';
    displayName: 'Update Denylist Entry';
    modifiedEntities: {
      MalwareDenylistEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: updateDenylistEntry.ParamsDefinition;
    rid: 'ri.action.update-denylist-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-denylist-entry';

    signatures: updateDenylistEntry.Signatures;
  };
  apiName: 'updateDenylistEntry';
  type: 'action';
  unsanitizedApiName: 'update-denylist-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateDenylistEntry: updateDenylistEntry = {
  apiName: 'updateDenylistEntry',
  type: 'action',
  unsanitizedApiName: 'update-denylist-entry',
  osdkMetadata: $osdkMetadata,
};
