import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HygieneScanReport } from './HygieneScanReport.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SuspiciousProcess {
  export type PropertyKeys =
    | 'createdAt'
    | 'detectedAt'
    | 'egressPermitted'
    | 'executablePath'
    | 'executionMode'
    | 'governanceStatus'
    | 'heuristicFlags'
    | 'pid'
    | 'processId'
    | 'processName'
    | 'reportId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceReport: $SingleLinkAccessor<HygieneScanReport>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedAt'
     */
    readonly detectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutablePath'
     */
    readonly executablePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HeuristicFlags'
     */
    readonly heuristicFlags: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Pid'
     */
    readonly pid: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessId'
     */
    readonly processId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProcessName'
     */
    readonly processName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SuspiciousProcess, SuspiciousProcess.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuspiciousProcess.Props = keyof SuspiciousProcess.Props,
  > = $Osdk.Instance<SuspiciousProcess, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuspiciousProcess.Props = keyof SuspiciousProcess.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SuspiciousProcess extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SuspiciousProcess';
  primaryKeyApiName: 'processId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SuspiciousProcess.ObjectSet;
    props: SuspiciousProcess.Props;
    linksType: SuspiciousProcess.Links;
    strictProps: SuspiciousProcess.StrictProps;
    requiredProps: 'processId';
    apiName: 'SuspiciousProcess';
    description: 'A running process flagged by v0 heuristics such as temp-path execution or miner tokens.';
    displayName: 'Suspicious Process';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourceReport: $ObjectMetadata.Link<HygieneScanReport, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'processId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedAt'
       */
      detectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutablePath'
       */
      executablePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HeuristicFlags'
       */
      heuristicFlags: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Pid'
       */
      pid: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessId'
       */
      processId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessName'
       */
      processName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SuspiciousProcess';
    status: 'ACTIVE';
    titleProperty: 'processId';
    type: 'object';
    visibility: undefined;
  };
}

export const SuspiciousProcess = {
  type: 'object',
  apiName: 'SuspiciousProcess',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'processId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SuspiciousProcess',
  },
} satisfies SuspiciousProcess & { internalDoNotUseMetadata: { rid: string } } as SuspiciousProcess;
