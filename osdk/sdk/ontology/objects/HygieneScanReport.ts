import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FleetEndpoint } from './FleetEndpoint.js';
import type { DiskCleanupTask } from './DiskCleanupTask.js';
import type { SuspiciousProcess } from './SuspiciousProcess.js';
import type { NetworkConnection } from './NetworkConnection.js';
import type { MalwareDenylistEntry } from './MalwareDenylistEntry.js';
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

export namespace HygieneScanReport {
  export type PropertyKeys =
    | 'createdAt'
    | 'diskUsedPercent'
    | 'egressPermitted'
    | 'endpointId'
    | 'entryId'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'htmlReportPath'
    | 'malwareStatus'
    | 'networkConnCount'
    | 'processCount'
    | 'reportId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cleanupTasks: DiskCleanupTask.ObjectSet;
    readonly endpoint: $SingleLinkAccessor<FleetEndpoint>;
    readonly matchedEntry: $SingleLinkAccessor<MalwareDenylistEntry>;
    readonly networkConnections: NetworkConnection.ObjectSet;
    readonly suspiciousProcesses: SuspiciousProcess.ObjectSet;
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
     *   display name: 'DiskUsedPercent'
     */
    readonly diskUsedPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndpointId'
     */
    readonly endpointId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HtmlReportPath'
     */
    readonly htmlReportPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MalwareStatus'
     */
    readonly malwareStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NetworkConnCount'
     */
    readonly networkConnCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessCount'
     */
    readonly processCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<HygieneScanReport, HygieneScanReport.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HygieneScanReport.Props = keyof HygieneScanReport.Props,
  > = $Osdk.Instance<HygieneScanReport, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HygieneScanReport.Props = keyof HygieneScanReport.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HygieneScanReport extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HygieneScanReport';
  primaryKeyApiName: 'reportId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HygieneScanReport.ObjectSet;
    props: HygieneScanReport.Props;
    linksType: HygieneScanReport.Links;
    strictProps: HygieneScanReport.StrictProps;
    requiredProps: 'reportId';
    apiName: 'HygieneScanReport';
    description: 'A single JSON or HTML scan report produced by the endpoint-care scan command, covering disk, processes, network, and malware status.';
    displayName: 'Hygiene Scan Report';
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
      cleanupTasks: $ObjectMetadata.Link<DiskCleanupTask, true>;
      endpoint: $ObjectMetadata.Link<FleetEndpoint, false>;
      matchedEntry: $ObjectMetadata.Link<MalwareDenylistEntry, false>;
      networkConnections: $ObjectMetadata.Link<NetworkConnection, true>;
      suspiciousProcesses: $ObjectMetadata.Link<SuspiciousProcess, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reportId';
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
       *   display name: 'DiskUsedPercent'
       */
      diskUsedPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndpointId'
       */
      endpointId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HtmlReportPath'
       */
      htmlReportPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MalwareStatus'
       */
      malwareStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NetworkConnCount'
       */
      networkConnCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessCount'
       */
      processCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.HygieneScanReport';
    status: 'ACTIVE';
    titleProperty: 'reportId';
    type: 'object';
    visibility: undefined;
  };
}

export const HygieneScanReport = {
  type: 'object',
  apiName: 'HygieneScanReport',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reportId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HygieneScanReport',
  },
} satisfies HygieneScanReport & { internalDoNotUseMetadata: { rid: string } } as HygieneScanReport;
